import {Image, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import {IMAGES} from '@/assets';

export function GalleryButton({onPress}: {onPress: () => void}) {
  const {t} = useTranslation();
  return (
    <TouchableOpacity onPress={onPress} accessibilityRole="button" accessibilityLabel={t('create.gallery')}>
      <Image source={IMAGES.createGallery} style={{width: 44, height: 36}} resizeMode="contain" />
    </TouchableOpacity>
  );
}
