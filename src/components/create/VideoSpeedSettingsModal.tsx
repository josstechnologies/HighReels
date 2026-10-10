import {Modal, Pressable, Text, TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';

const SPEEDS = [0.3, 0.5, 1, 1.5, 2, 3];

export function VideoSpeedSettingsModal({
  visible,
  selectedSpeed,
  onSelectSpeed,
  onClose,
}: {
  visible: boolean;
  selectedSpeed: number;
  onSelectSpeed: (speed: number) => void;
  onClose: () => void;
}) {
  const {t} = useTranslation();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 justify-end">
        <Pressable className="absolute inset-0 bg-black/50" onPress={onClose} />
        <View className="rounded-t-3xl bg-white px-5 pb-8 pt-3">
          <View className="mb-4 items-center">
            <View className="h-1 w-10 rounded-full bg-grey-100" />
          </View>
          <Text className="font-NunitoSans_700Bold text-center text-[20px] text-black">{t('create.speed')}</Text>
          <View className="mt-6 flex-row flex-wrap justify-between">
            {SPEEDS.map((value) => {
              const selected = selectedSpeed === value;
              return (
                <TouchableOpacity
                  key={value}
                  onPress={() => onSelectSpeed(value)}
                  accessibilityRole="button"
                  accessibilityState={{selected}}
                  className={`mb-3 h-12 w-[31%] items-center justify-center rounded-2xl border-2 ${selected ? 'border-black bg-white' : 'border-transparent bg-secondary'}`}>
                  <Text className="font-NunitoSans_600SemiBold text-[16px] text-black">{value}x</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <TouchableOpacity
            onPress={onClose}
            accessibilityRole="button"
            className="mt-4 h-14 w-full items-center justify-center rounded-2xl bg-primary">
            <Text className="font-NunitoSans_700Bold text-[16px] text-white">{t('create.done')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
