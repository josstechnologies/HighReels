import {Image, View} from 'react-native';
import {useCreateCameraStore} from '@/store/createCameraStore';
import {TopControls} from './TopControls';
import {LayoutPicker} from './LayoutPicker';
import {DurationModeBar} from './DurationModeBar';
import {GalleryButton} from './GalleryButton';
import {CreateCaptureButton} from './CreateCaptureButton';
import type {CreateCaptureButtonProps} from './types';

const LENS_IMAGES = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&h=200&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&h=200&q=80',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&h=200&q=80',
];

function LensThumb({uri}: {uri: string}) {
  return <Image source={{uri}} style={{width: 46, height: 46, borderRadius: 23, marginHorizontal: 5, borderWidth: 1.5, borderColor: '#fff'}} />;
}

export function CreatePostUI({
  onGalleryOpen,
  capture,
  showCaptureButton = true,
  showDurationBarRow = true,
}: {
  onGalleryOpen: () => void;
  capture: CreateCaptureButtonProps;
  showCaptureButton?: boolean;
  showDurationBarRow?: boolean;
}) {
  const isLayoutMode = useCreateCameraStore((s) => s.isLayoutMode);

  return (
    <>
      <TopControls />
      <View className="items-center pb-2" pointerEvents="box-none">
        {isLayoutMode ? (
          <LayoutPicker />
        ) : showDurationBarRow ? (
          <View className="w-full">
            <DurationModeBar />
            <View className="absolute inset-y-0 right-3 z-10 justify-center" style={{elevation: 10}}>
              <GalleryButton onPress={onGalleryOpen} />
            </View>
          </View>
        ) : null}
        {showCaptureButton ? (
          <View className="mt-3 flex-row items-center justify-center">
            <LensThumb uri={LENS_IMAGES[0]} />
            <LensThumb uri={LENS_IMAGES[1]} />
            <CreateCaptureButton {...capture} showRecordingRing />
            <LensThumb uri={LENS_IMAGES[2]} />
            <LensThumb uri={LENS_IMAGES[3]} />
          </View>
        ) : null}
      </View>
    </>
  );
}
