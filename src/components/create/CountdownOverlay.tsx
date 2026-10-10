import {Text, View} from 'react-native';
import {useCreateCameraStore} from '@/store/createCameraStore';
import {createStyles} from './createStyles';

export function CountdownOverlay() {
  const countdown = useCreateCameraStore((s) => s.countdown);
  if (countdown === null) return null;
  return (
    <View style={createStyles.countdownOverlay}>
      <Text style={createStyles.countdownText}>{countdown}</Text>
    </View>
  );
}
