import {Pressable, View, useWindowDimensions} from 'react-native';
import {Image} from 'expo-image';
import {getCameraFrame, getSlotCount} from '@/constants/layout';
import {useCreateCameraStore} from '@/store/createCameraStore';

export function LayoutGrid() {
  const {width: windowW, height: windowH} = useWindowDimensions();
  const activeLayout = useCreateCameraStore((s) => s.activeLayout);
  const layoutImages = useCreateCameraStore((s) => s.layoutImages);
  const setLayoutImages = useCreateCameraStore((s) => s.setLayoutImages);
  const activeSlotIndex = useCreateCameraStore((s) => s.activeSlotIndex);
  const setActiveSlotIndex = useCreateCameraStore((s) => s.setActiveSlotIndex);
  const slotCount = getSlotCount(activeLayout);

  return (
    <View style={{flex: 1}}>
      {Array.from({length: slotCount}).map((_, index) => {
        const isFilled = !!layoutImages[index];
        const isActive = index === activeSlotIndex;
        const frame = getCameraFrame(activeLayout, index, windowW, windowH);
        return (
          <Pressable
            key={`slot-${index}`}
            onPress={() => {
              if (isActive && isFilled) {
                const next = [...layoutImages];
                next[index] = '';
                setLayoutImages(next);
              } else {
                setActiveSlotIndex(index);
              }
            }}
            style={{
              position: 'absolute',
              ...frame,
              backgroundColor: isActive && !isFilled ? 'transparent' : '#E5E5E5',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: isActive ? 2 : 1,
              borderColor: isActive ? '#FFD700' : '#fff',
            }}>
            {isFilled && !isActive ? <Image source={{uri: layoutImages[index]}} style={{width: '100%', height: '100%'}} contentFit="cover" /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}
