import {Text, TouchableOpacity, View} from 'react-native';
import {useRouter} from 'expo-router';
import {useTranslation} from 'react-i18next';
import {SVGS} from '@/assets';
import {
  CreateCameraSwitch,
  CreateExpand,
  CreateFilters,
  CreateFlashOff,
  CreateFlip,
  CreateFrame,
  CreateMic,
  CreateSong,
  CreateSpeed2x,
  CreateTimer,
  CreateWand,
} from '@/assets/SVGS/Create/createRail';
import {useCreateCameraStore} from '@/store/createCameraStore';

const ICON = 30;

export function TopControls() {
  const {t} = useTranslation();
  const {back, canGoBack, navigate} = useRouter();
  const flashOn = useCreateCameraStore((s) => s.flashOn);
  const toggleFlash = useCreateCameraStore((s) => s.toggleFlash);
  const timerSetting = useCreateCameraStore((s) => s.timerSetting);
  const setIsModalVisible = useCreateCameraStore((s) => s.setIsModalVisible);
  const isLayoutMode = useCreateCameraStore((s) => s.isLayoutMode);
  const setIsLayoutMode = useCreateCameraStore((s) => s.setIsLayoutMode);
  const videoSpeed = useCreateCameraStore((s) => s.videoSpeed);
  const setIsSpeedModalVisible = useCreateCameraStore((s) => s.setIsSpeedModalVisible);
  const aspectRatio = useCreateCameraStore((s) => s.aspectRatio);
  const toggleAspectRatio = useCreateCameraStore((s) => s.toggleAspectRatio);
  const toggleFacing = useCreateCameraStore((s) => s.toggleFacing);
  const active = (on: boolean) => (on ? '#FFD700' : '#fff');

  return (
    <View className="flex-1" pointerEvents="box-none">
      <TouchableOpacity
        onPress={() => (canGoBack() ? back() : navigate('/'))}
        accessibilityRole="button"
        accessibilityLabel={t('create.close')}
        hitSlop={12}
        className="absolute left-4 top-4">
        <SVGS.Close width={ICON} height={ICON} color="#FFFFFF" />
      </TouchableOpacity>
      <View className="absolute top-4 flex-row items-center self-center rounded-full bg-black/50 px-4 py-2" pointerEvents="none">
        <CreateSong width={16} height={16} color="#fff" />
        <Text className="font-NunitoSans_500Medium ml-2 text-[14px] text-white">{t('create.addSound')}</Text>
      </View>
      <View className="absolute right-4 top-4 items-center gap-4" pointerEvents="box-none">
        <TouchableOpacity onPress={toggleFacing} accessibilityRole="button" accessibilityLabel={t('create.flip')}>
          <CreateFlip width={ICON} height={ICON} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={toggleFlash} accessibilityRole="button" accessibilityLabel={t('create.flash')}>
          <CreateFlashOff width={ICON} height={ICON} color={active(flashOn)} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setIsModalVisible(true)} accessibilityRole="button" accessibilityLabel={t('create.timer')}>
          <CreateTimer width={ICON} height={ICON} color={active(timerSetting > 0)} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setIsLayoutMode(true)} accessibilityRole="button" accessibilityLabel={t('create.layout')}>
          <CreateFrame width={ICON} height={ICON} color={active(isLayoutMode)} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setIsSpeedModalVisible(true)} accessibilityRole="button" accessibilityLabel={t('create.speed')}>
          <CreateSpeed2x width={ICON} height={ICON} color={active(videoSpeed !== 1)} />
        </TouchableOpacity>
        <CreateFilters width={ICON} height={ICON} color="#fff" />
        <CreateWand width={ICON} height={ICON} color="#fff" />
        <CreateMic width={ICON} height={ICON} color="#fff" />
        <CreateCameraSwitch width={ICON} height={ICON} color="#fff" />
        <TouchableOpacity onPress={toggleAspectRatio} accessibilityRole="button" accessibilityLabel={t('create.aspect')}>
          <CreateExpand width={ICON} height={ICON} color={active(aspectRatio !== '9:16')} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
