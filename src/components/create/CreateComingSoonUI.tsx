import {Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useCreateCameraStore} from '@/store/createCameraStore';
import {createStyles} from './createStyles';
import {createModeLabel} from './CreateModeBar';

export function CreateComingSoonUI() {
  const {t} = useTranslation();
  const mode = useCreateCameraStore((s) => s.selectedCreateMode);
  return (
    <View style={createStyles.comingSoonContainer} pointerEvents="box-none">
      <Text style={createStyles.comingSoonText}>{t('create.comingSoon', {mode: createModeLabel(mode, t)})}</Text>
    </View>
  );
}
