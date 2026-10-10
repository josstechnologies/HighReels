import {useCallback, useEffect, useRef, useState} from 'react';
import {FlatList, StyleSheet, TouchableOpacity, View, useWindowDimensions} from 'react-native';
import {useFocusEffect} from 'expo-router';
import {useTranslation} from 'react-i18next';
import Animated, {Extrapolation, interpolate, interpolateColor, useAnimatedStyle, useSharedValue, type SharedValue} from 'react-native-reanimated';
import {DURATION_MODES, getCreateCameraState, useCreateCameraStore} from '@/store/createCameraStore';

const DEFAULT_ITEM_WIDTH = 70;
const CHIP_HEIGHT = 32;

function durationLabel(item: string, t: (key: string) => string) {
  if (item === 'PHOTO') return t('create.photo');
  if (item === 'TEXT') return t('create.text');
  return item;
}

function DurationLabel({label, index, scrollX, centers}: {label: string; index: number; scrollX: SharedValue<number>; centers: SharedValue<number[]>}) {
  const textStyle = useAnimatedStyle(() => {
    const dist = Math.abs(scrollX.value - (centers.value[index] ?? 0));
    const amount = interpolate(dist, [0, 36], [1, 0], Extrapolation.CLAMP);
    return {color: interpolateColor(amount, [0, 1], ['#ffffff', '#000000'])};
  });

  return <Animated.Text style={[styles.label, textStyle]}>{label}</Animated.Text>;
}

export function DurationModeBar() {
  const {t} = useTranslation();
  const {width: windowW} = useWindowDimensions();
  const selectedMode = useCreateCameraStore((s) => s.selectedMode);
  const setSelectedMode = useCreateCameraStore((s) => s.setSelectedMode);
  const setSelectedVideoDuration = useCreateCameraStore((s) => s.setSelectedVideoDuration);
  const setActiveTab = useCreateCameraStore((s) => s.setActiveTab);
  const clearRecordedClips = useCreateCameraStore((s) => s.clearRecordedClips);
  const scrollX = useSharedValue(0);
  const centers = useSharedValue<number[]>(new Array(DURATION_MODES.length).fill(0));
  const chipWidths = useSharedValue<number[]>(new Array(DURATION_MODES.length).fill(DEFAULT_ITEM_WIDTH - 24));

  const choose = (item: string) => {
    setSelectedMode(item);
    if (item === 'PHOTO') {
      clearRecordedClips();
      setActiveTab('photo');
      return;
    }
    if (item.endsWith('s')) {
      setSelectedVideoDuration(Number.parseInt(item, 10));
      setActiveTab('video');
    }
  };
  const listRef = useRef<FlatList>(null);
  const [itemWidths, setItemWidths] = useState<number[]>(new Array(DURATION_MODES.length).fill(DEFAULT_ITEM_WIDTH));
  const [listWidth, setListWidth] = useState(windowW);
  const itemWidthsRef = useRef(itemWidths);
  const listWidthRef = useRef(listWidth);

  useEffect(() => {
    listWidthRef.current = listWidth;
    itemWidthsRef.current = itemWidths;
  }, [itemWidths, listWidth]);

  const getPadding = (widths: number[], width: number) => Math.max(0, width / 2 - (widths[0] || DEFAULT_ITEM_WIDTH) / 2 + 16);
  const getTargetOffset = (index: number, widths: number[], width: number) => {
    const offsetBefore = widths.slice(0, index).reduce((sum, width) => sum + width, 0);
    return Math.max(0, getPadding(widths, width) + offsetBefore + (widths[index] || DEFAULT_ITEM_WIDTH) / 2 - width / 2);
  };

  useEffect(() => {
    centers.value = DURATION_MODES.map((_, index) => getTargetOffset(index, itemWidths, listWidth));
    chipWidths.value = itemWidths.map((width) => Math.max(32, width - 24));
  }, [centers, chipWidths, itemWidths, listWidth]);

  const chipStyle = useAnimatedStyle(() => {
    const offsets = centers.value;
    const widths = chipWidths.value;
    const x = scrollX.value;
    let index = 0;
    while (index < offsets.length - 1 && x > offsets[index + 1]) index += 1;
    const start = offsets[index] ?? 0;
    const end = offsets[index + 1] ?? start;
    const span = Math.max(1, end - start);
    const progress = Math.min(1, Math.max(0, (x - start) / span));
    const from = widths[index] ?? 48;
    const to = widths[index + 1] ?? from;
    return {width: from + (to - from) * progress};
  });

  useFocusEffect(
    useCallback(() => {
      if (getCreateCameraState().isRecording) return;
      const timer = setTimeout(() => {
        const index = DURATION_MODES.indexOf('PHOTO');
        if (index === -1 || !listRef.current) return;
        const offset = getTargetOffset(index, itemWidthsRef.current, listWidthRef.current);
        scrollX.value = offset;
        listRef.current.scrollToOffset({animated: false, offset});
      }, 100);
      return () => clearTimeout(timer);
    }, [scrollX])
  );

  return (
    <View className="w-full" onLayout={(event) => setListWidth(event.nativeEvent.layout.width)}>
      <View pointerEvents="none" style={StyleSheet.absoluteFill} className="items-center justify-center">
        <Animated.View style={[styles.chip, chipStyle]} />
      </View>
      <FlatList
        horizontal
        data={DURATION_MODES as unknown as string[]}
        ref={listRef}
        snapToAlignment="start"
        decelerationRate="fast"
        scrollEventThrottle={16}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{paddingHorizontal: getPadding(itemWidths, listWidth)}}
        snapToOffsets={DURATION_MODES.map((_, index) => getTargetOffset(index, itemWidths, listWidth))}
        onScroll={(event) => {
          const offsetX = event.nativeEvent.contentOffset.x;
          scrollX.value = offsetX;
          let closestIndex = 0;
          let minDistance = Infinity;
          for (let index = 0; index < DURATION_MODES.length; index++) {
            const distance = Math.abs(offsetX - getTargetOffset(index, itemWidths, listWidth));
            if (distance < minDistance) {
              minDistance = distance;
              closestIndex = index;
            }
          }
          const next = DURATION_MODES[closestIndex];
          if (next && next !== selectedMode) choose(next);
        }}
        renderItem={({item, index}) => (
          <TouchableOpacity
            onLayout={(event) => {
              const newWidth = event.nativeEvent.layout.width;
              if (Math.abs(itemWidths[index] - newWidth) <= 1) return;
              setItemWidths((prev) => {
                const next = [...prev];
                next[index] = newWidth;
                return next;
              });
            }}
            onPress={() => {
              choose(item);
              listRef.current?.scrollToOffset({offset: getTargetOffset(index, itemWidths, listWidth), animated: true});
            }}
            style={styles.item}>
            <DurationLabel label={durationLabel(item, t)} index={index} scrollX={scrollX} centers={centers} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: CHIP_HEIGHT,
    borderRadius: CHIP_HEIGHT / 2,
    backgroundColor: '#fff',
  },
  item: {
    height: CHIP_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  label: {
    fontFamily: 'NunitoSans_600SemiBold',
    fontSize: 15,
    paddingHorizontal: 12,
  },
});
