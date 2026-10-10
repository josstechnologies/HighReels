import {useCallback, useEffect, useRef, useState} from 'react';
import {Pressable, StyleSheet, Text, View, useWindowDimensions} from 'react-native';
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect} from 'expo-router';
import {CameraView, useCameraPermissions} from 'expo-camera';
import {useSharedValue} from 'react-native-reanimated';
import {useTranslation} from 'react-i18next';
import {getCameraFrame} from '@/constants/layout';
import {createCameraActions, getCreateCameraState, useCreateCameraStore} from '@/store/createCameraStore';
import {CameraSettingsModal} from '@/components/create/CameraSettingsModal';
import {CountdownOverlay} from '@/components/create/CountdownOverlay';
import {CreateComingSoonUI} from '@/components/create/CreateComingSoonUI';
import {CreateModeBar} from '@/components/create/CreateModeBar';
import {CreatePostUI} from '@/components/create/CreatePostUI';
import {LayoutGrid} from '@/components/create/LayoutGrid';
import {VideoSpeedSettingsModal} from '@/components/create/VideoSpeedSettingsModal';
import {CAPTURE_BUTTON_CIRCUMFERENCE} from '@/components/create/createStyles';

export default function Create() {
  const {t} = useTranslation();
  const insets = useSafeAreaInsets();
  const {width: windowW, height: windowH} = useWindowDimensions();
  const [permission, requestPermission] = useCameraPermissions();
  const [isActive, setIsActive] = useState(false);
  const recordingProgress = useSharedValue(0);
  const countdownTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const facing = useCreateCameraStore((s) => s.facing);
  const flashOn = useCreateCameraStore((s) => s.flashOn);
  const aspectRatio = useCreateCameraStore((s) => s.aspectRatio);
  const isLayoutMode = useCreateCameraStore((s) => s.isLayoutMode);
  const activeLayout = useCreateCameraStore((s) => s.activeLayout);
  const activeSlotIndex = useCreateCameraStore((s) => s.activeSlotIndex);
  const selectedCreateMode = useCreateCameraStore((s) => s.selectedCreateMode);
  const selectCreateMode = useCreateCameraStore((s) => s.selectCreateMode);
  const isModalVisible = useCreateCameraStore((s) => s.isModalVisible);
  const setIsModalVisible = useCreateCameraStore((s) => s.setIsModalVisible);
  const isSpeedModalVisible = useCreateCameraStore((s) => s.isSpeedModalVisible);
  const setIsSpeedModalVisible = useCreateCameraStore((s) => s.setIsSpeedModalVisible);
  const activeTab = useCreateCameraStore((s) => s.activeTab);
  const setActiveTab = useCreateCameraStore((s) => s.setActiveTab);
  const selectedMode = useCreateCameraStore((s) => s.selectedMode);
  const setSelectedMode = useCreateCameraStore((s) => s.setSelectedMode);
  const selectedCountdown = useCreateCameraStore((s) => s.selectedCountdown);
  const setSelectedCountdown = useCreateCameraStore((s) => s.setSelectedCountdown);
  const setTimerSetting = useCreateCameraStore((s) => s.setTimerSetting);
  const selectedVideoDuration = useCreateCameraStore((s) => s.selectedVideoDuration);
  const setSelectedVideoDuration = useCreateCameraStore((s) => s.setSelectedVideoDuration);
  const videoSpeed = useCreateCameraStore((s) => s.videoSpeed);
  const setVideoSpeed = useCreateCameraStore((s) => s.setVideoSpeed);

  useFocusEffect(
    useCallback(() => {
      setIsActive(true);
      if (!getCreateCameraState().isRecording) createCameraActions.resetForFocus();
      return () => setIsActive(false);
    }, [])
  );

  useEffect(
    () => () => {
      if (countdownTimer.current) clearInterval(countdownTimer.current);
    },
    []
  );

  const onShutter = () => {
    const current = getCreateCameraState();
    if (current.countdown !== null || current.timerSetting === 0) return;
    let left = current.timerSetting;
    createCameraActions.setCountdown(left);
    countdownTimer.current = setInterval(() => {
      left -= 1;
      createCameraActions.setCountdown(left > 0 ? left : null);
      if (left <= 0 && countdownTimer.current) clearInterval(countdownTimer.current);
    }, 1000);
  };

  if (!permission) return <View className="flex-1 bg-black" />;

  if (!permission.granted) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-black px-8">
        <Text className="font-NunitoSans_500Medium text-center text-[15px] text-white">{t('create.cameraPermission')}</Text>
        <Pressable onPress={requestPermission} className="mt-4">
          <Text className="font-NunitoSans_700Bold text-[15px] text-primary">{t('create.grant')}</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const previewStyle = isLayoutMode
    ? {position: 'absolute' as const, ...getCameraFrame(activeLayout, activeSlotIndex, windowW, windowH)}
    : {width: '100%' as const, height: aspectRatio === '9:16' ? ('100%' as const) : aspectRatio === '3:4' ? windowW * (4 / 3) : windowW};
  const liveMode = selectedCreateMode === 'POST' || selectedCreateMode === 'ANONYMOUS' || selectedCreateMode === 'MAKEUP';

  return (
    <View className="flex-1 bg-black">
      <View className="flex-1">
        <View style={[StyleSheet.absoluteFill, {backgroundColor: '#000', justifyContent: 'center'}]}>
          {isActive ? <CameraView style={previewStyle} facing={facing} flash={flashOn ? 'on' : 'off'} mirror={facing === 'front'} /> : null}
        </View>
        {isLayoutMode && liveMode ? (
          <View style={[StyleSheet.absoluteFill, {zIndex: 5}]}>
            <LayoutGrid />
          </View>
        ) : null}
        <SafeAreaView className="flex-1" edges={['top']} pointerEvents="box-none" style={{zIndex: 10}}>
          {liveMode ? <CountdownOverlay /> : null}
          {liveMode ? (
            <CreatePostUI
              onGalleryOpen={() => {}}
              showCaptureButton={selectedCreateMode !== 'MAKEUP'}
              showDurationBarRow={selectedCreateMode !== 'MAKEUP'}
              capture={{onPress: onShutter, recordingProgress, circumference: CAPTURE_BUTTON_CIRCUMFERENCE}}
            />
          ) : (
            <CreateComingSoonUI />
          )}
          {!isLayoutMode ? <CreateModeBar selectedMode={selectedCreateMode} onSelectMode={selectCreateMode} /> : null}
          <View style={{height: insets.bottom}} />
        </SafeAreaView>
      </View>
      <CameraSettingsModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedMode={selectedMode}
        setSelectedMode={setSelectedMode}
        selectedCountdown={selectedCountdown}
        setSelectedCountdown={setSelectedCountdown}
        setTimerSetting={setTimerSetting}
        selectedVideoDuration={selectedVideoDuration}
        setSelectedVideoDuration={setSelectedVideoDuration}
      />
      <VideoSpeedSettingsModal
        visible={isSpeedModalVisible}
        selectedSpeed={videoSpeed}
        onSelectSpeed={setVideoSpeed}
        onClose={() => setIsSpeedModalVisible(false)}
      />
    </View>
  );
}
