import type {SharedValue} from 'react-native-reanimated';

export const CREATE_MODES = ['SELF-EDIT', 'MAKEUP', 'ANONYMOUS', 'POST', 'DIRECTOR CAMERA', 'BUILD'] as const;
export type CreateMode = (typeof CREATE_MODES)[number];

export const PLACEHOLDER_CREATE_MODES: CreateMode[] = ['SELF-EDIT', 'DIRECTOR CAMERA', 'BUILD'];

export type CreateCaptureButtonProps = {
  onPress: () => void;
  onPressIn?: () => void;
  onPressOut?: () => void;
  onLongPress?: () => void;
  showRecordingRing?: boolean;
  isRecording?: boolean;
  recordedClipDurations?: number[];
  selectedVideoDuration?: number;
  recordingProgress: SharedValue<number>;
  circumference: number;
};
