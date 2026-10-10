import {Pressable, StyleSheet, View} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import Animated, {createAnimatedComponent, useAnimatedProps} from 'react-native-reanimated';
import type {CreateCaptureButtonProps} from './types';
import {CAPTURE_BUTTON_CONFIG, CAPTURE_BUTTON_RADIUS, CAPTURE_BUTTON_RING_RADIUS, createStyles} from './createStyles';

const AnimatedCircle = createAnimatedComponent(Circle);

export function CreateCaptureButton({
  onPress,
  onPressIn,
  onPressOut,
  onLongPress,
  showRecordingRing = false,
  isRecording = false,
  recordedClipDurations = [],
  selectedVideoDuration = 15,
  recordingProgress,
  circumference,
}: CreateCaptureButtonProps) {
  const animatedCircleProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - recordingProgress.value),
  }));
  const showRing = showRecordingRing && (isRecording || recordedClipDurations.length > 0);

  return (
    <Pressable onPressIn={onPressIn} onPress={onPress} onLongPress={onLongPress} onPressOut={onPressOut} delayLongPress={onLongPress ? 200 : undefined}>
      <Animated.View style={[createStyles.captureButtonOuter, {backgroundColor: '#FF00000A'}]} />
      {showRing ? (
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <Svg width={CAPTURE_BUTTON_CONFIG.SIZE} height={CAPTURE_BUTTON_CONFIG.SIZE} style={{transform: [{rotate: '-90deg'}]}}>
            <AnimatedCircle
              cx={CAPTURE_BUTTON_RADIUS}
              cy={CAPTURE_BUTTON_RADIUS}
              r={CAPTURE_BUTTON_RING_RADIUS}
              stroke="#FFD700"
              strokeWidth={CAPTURE_BUTTON_CONFIG.STROKE_WIDTH}
              fill="none"
              strokeDasharray={circumference}
              animatedProps={animatedCircleProps}
              strokeLinecap="round"
            />
          </Svg>
        </View>
      ) : null}
    </Pressable>
  );
}
