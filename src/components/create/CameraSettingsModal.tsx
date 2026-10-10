import {Modal, Pressable, Text, TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';

const DURATIONS = [10, 15, 30, 60];

export function CameraSettingsModal({
  visible,
  onClose,
  activeTab,
  setActiveTab,
  selectedMode,
  setSelectedMode,
  selectedCountdown,
  setSelectedCountdown,
  setTimerSetting,
  selectedVideoDuration,
  setSelectedVideoDuration,
}: {
  visible: boolean;
  onClose: () => void;
  activeTab: 'photo' | 'video';
  setActiveTab: (tab: 'photo' | 'video') => void;
  selectedMode: string;
  setSelectedMode: (mode: string) => void;
  selectedCountdown: 3 | 5 | 10;
  setSelectedCountdown: (value: 3 | 5 | 10) => void;
  setTimerSetting: (value: 0 | 3 | 5 | 10) => void;
  selectedVideoDuration: number;
  setSelectedVideoDuration: (value: number) => void;
}) {
  const {t} = useTranslation();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable className="flex-1 bg-black/60" onPress={onClose}>
        <View className="flex-1 justify-end">
          <Pressable className="rounded-t-3xl bg-[#111] px-5 pb-8 pt-5" onPress={(event) => event.stopPropagation()}>
            <View className="mb-8 mt-2 flex-row justify-center gap-4">
              <TouchableOpacity
                onPress={() => {
                  setActiveTab('photo');
                  setSelectedMode('PHOTO');
                }}
                className={`rounded-full px-8 py-2 ${activeTab === 'photo' ? 'bg-white' : 'bg-transparent'}`}>
                <Text className={`font-NunitoSans_700Bold text-base ${activeTab === 'photo' ? 'text-black' : 'text-[#888]'}`}>{t('create.photo')}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setActiveTab('video');
                  if (selectedMode === 'PHOTO') setSelectedMode('15s');
                }}
                className={`rounded-full px-8 py-2 ${activeTab === 'video' ? 'bg-white' : 'bg-transparent'}`}>
                <Text className={`font-NunitoSans_700Bold text-base ${activeTab === 'video' ? 'text-black' : 'text-[#888]'}`}>{t('create.video')}</Text>
              </TouchableOpacity>
            </View>
            <Text className="font-NunitoSans_600SemiBold mb-4 text-base text-white">{t('create.countdown')}</Text>
            <View className="flex-row gap-3">
              {([3, 5, 10] as const).map((value) => (
                <TouchableOpacity
                  key={value}
                  onPress={() => {
                    setSelectedCountdown(value);
                    setTimerSetting(value);
                  }}
                  className={`h-14 flex-1 items-center justify-center rounded-2xl ${selectedCountdown === value ? 'bg-white' : 'bg-[#222]'}`}>
                  <Text className={`font-NunitoSans_700Bold text-base ${selectedCountdown === value ? 'text-black' : 'text-white'}`}>{value}s</Text>
                </TouchableOpacity>
              ))}
            </View>
            {activeTab === 'video' ? (
              <View className="mt-8">
                <Text className="font-NunitoSans_600SemiBold mb-4 text-base text-white">{t('create.videoDuration')}</Text>
                <View className="flex-row gap-3">
                  {DURATIONS.map((value) => (
                    <TouchableOpacity
                      key={value}
                      onPress={() => setSelectedVideoDuration(value)}
                      className={`h-14 flex-1 items-center justify-center rounded-2xl ${selectedVideoDuration === value ? 'bg-white' : 'bg-[#222]'}`}>
                      <Text className={`font-NunitoSans_700Bold text-base ${selectedVideoDuration === value ? 'text-black' : 'text-[#FFD700]'}`}>{value}s</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ) : null}
            <TouchableOpacity onPress={onClose} className="mt-8 h-[52px] w-full items-center justify-center rounded-full bg-white">
              <Text className="font-NunitoSans_700Bold text-base text-black">{t('create.done')}</Text>
            </TouchableOpacity>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}
