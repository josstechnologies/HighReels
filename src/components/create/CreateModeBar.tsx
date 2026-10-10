import {useCallback, useEffect, useRef, useState} from 'react';
import {FlatList, Text, TouchableOpacity, View, useWindowDimensions} from 'react-native';
import {useTranslation} from 'react-i18next';
import {CREATE_MODES, type CreateMode} from './types';

const MODE_LABEL = {
  'SELF-EDIT': 'create.selfEdit',
  MAKEUP: 'create.makeup',
  ANONYMOUS: 'create.anonymous',
  POST: 'create.post',
  'DIRECTOR CAMERA': 'create.director',
  BUILD: 'create.build',
} as const;

export function createModeLabel(mode: CreateMode, t: (key: (typeof MODE_LABEL)[CreateMode]) => string) {
  return t(MODE_LABEL[mode]);
}

const DEFAULT_ITEM_WIDTH = 100;

export function CreateModeBar({selectedMode, onSelectMode}: {selectedMode: string; onSelectMode: (mode: CreateMode) => void}) {
  const {t} = useTranslation();
  const {width: windowW} = useWindowDimensions();
  const listRef = useRef<FlatList<CreateMode>>(null);
  const [listWidth, setListWidth] = useState(windowW);
  const [itemWidths, setItemWidths] = useState<number[]>(() => new Array(CREATE_MODES.length).fill(DEFAULT_ITEM_WIDTH));
  const hasInitialScroll = useRef(false);

  const getPaddingHorizontal = useCallback(
    (widths: number[]) => Math.max(0, listWidth / 2 - (widths[0] || DEFAULT_ITEM_WIDTH) / 2 + 16),
    [listWidth]
  );
  const getTargetOffset = useCallback(
    (index: number, widths: number[]) => {
      const offsetBefore = widths.slice(0, index).reduce((sum, width) => sum + width, 0);
      return getPaddingHorizontal(widths) + offsetBefore + (widths[index] || DEFAULT_ITEM_WIDTH) / 2 - listWidth / 2;
    },
    [getPaddingHorizontal, listWidth]
  );
  const scrollToMode = useCallback(
    (mode: string, animated = true) => {
      const index = CREATE_MODES.indexOf(mode as CreateMode);
      if (index === -1) return;
      listRef.current?.scrollToOffset({offset: Math.max(0, getTargetOffset(index, itemWidths)), animated});
    },
    [getTargetOffset, itemWidths]
  );

  useEffect(() => {
    if (hasInitialScroll.current || listWidth <= 0) return;
    const index = CREATE_MODES.indexOf(selectedMode as CreateMode);
    if (index === -1) return;
    hasInitialScroll.current = true;
    requestAnimationFrame(() => scrollToMode(selectedMode, false));
  }, [listWidth, scrollToMode, selectedMode]);

  return (
    <View className="w-full" onLayout={(event) => setListWidth(event.nativeEvent.layout.width)}>
      <FlatList
        horizontal
        ref={listRef}
        data={[...CREATE_MODES]}
        keyExtractor={(item) => item}
        snapToAlignment="start"
        decelerationRate="fast"
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{paddingHorizontal: getPaddingHorizontal(itemWidths)}}
        snapToOffsets={CREATE_MODES.map((_, index) => Math.max(0, getTargetOffset(index, itemWidths)))}
        onScroll={(event) => {
          const offsetX = event.nativeEvent.contentOffset.x;
          let closest: CreateMode = CREATE_MODES[0];
          let minDistance = Infinity;
          CREATE_MODES.forEach((mode, index) => {
            const distance = Math.abs(offsetX - getTargetOffset(index, itemWidths));
            if (distance < minDistance) {
              minDistance = distance;
              closest = mode;
            }
          });
          if (closest !== selectedMode) onSelectMode(closest);
        }}
        renderItem={({item, index}) => {
          const isActive = selectedMode === item;
          return (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityState={{selected: isActive}}
              style={{alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14}}
              onPress={() => {
                onSelectMode(item);
                scrollToMode(item, true);
              }}
              onLayout={(event) => {
                const newWidth = event.nativeEvent.layout.width;
                if (Math.abs(itemWidths[index] - newWidth) <= 1) return;
                setItemWidths((prev) => {
                  const next = [...prev];
                  next[index] = newWidth;
                  return next;
                });
              }}>
              <Text
                style={{color: isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.55)'}}
                className={isActive ? 'font-NunitoSans_700Bold text-[15px]' : 'font-NunitoSans_500Medium text-[15px]'}>
                {createModeLabel(item, t)}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}
