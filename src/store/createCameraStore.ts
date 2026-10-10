import {useSyncExternalStore} from 'react';
import type {LayoutType} from '@/constants/layout';
import type {CreateMode} from '@/components/create/types';

export const DURATION_MODES = ['60s', '30s', '15s', 'PHOTO', 'TEXT'] as const;
export type DurationMode = (typeof DURATION_MODES)[number];

export type CreateCameraState = {
  selectedCreateMode: CreateMode;
  facing: 'front' | 'back';
  flashOn: boolean;
  aspectRatio: '9:16' | '3:4';
  videoSpeed: number;
  timerSetting: 0 | 3 | 5 | 10;
  selectedMode: string;
  selectedCountdown: 3 | 5 | 10;
  selectedVideoDuration: number;
  isModalVisible: boolean;
  isSpeedModalVisible: boolean;
  activeTab: 'photo' | 'video';
  countdown: number | null;
  isLayoutMode: boolean;
  activeLayout: LayoutType;
  layoutImages: string[];
  activeSlotIndex: number;
  recordedClips: string[];
  recordedClipDurations: number[];
  isRecording: boolean;
};

const initial: CreateCameraState = {
  selectedCreateMode: 'POST',
  facing: 'front',
  flashOn: false,
  aspectRatio: '9:16',
  videoSpeed: 1,
  timerSetting: 0,
  selectedMode: 'PHOTO',
  selectedCountdown: 3,
  selectedVideoDuration: 15,
  isModalVisible: false,
  isSpeedModalVisible: false,
  activeTab: 'photo',
  countdown: null,
  isLayoutMode: false,
  activeLayout: 'three',
  layoutImages: [],
  activeSlotIndex: 0,
  recordedClips: [],
  recordedClipDurations: [],
  isRecording: false,
};

let state = initial;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());
const patch = (partial: Partial<CreateCameraState>) => {
  state = {...state, ...partial};
  emit();
};

export const createCameraActions = {
  toggleFacing: () => patch({facing: state.facing === 'front' ? 'back' : 'front'}),
  toggleFlash: () => patch({flashOn: !state.flashOn}),
  toggleAspectRatio: () => patch({aspectRatio: state.aspectRatio === '9:16' ? '3:4' : '9:16'}),
  setTimerSetting: (timerSetting: 0 | 3 | 5 | 10) => patch({timerSetting}),
  setSelectedMode: (selectedMode: string) => patch({selectedMode}),
  setSelectedCountdown: (selectedCountdown: 3 | 5 | 10) => patch({selectedCountdown}),
  setSelectedVideoDuration: (selectedVideoDuration: number) => patch({selectedVideoDuration}),
  setIsModalVisible: (isModalVisible: boolean) => patch({isModalVisible}),
  setIsSpeedModalVisible: (isSpeedModalVisible: boolean) => patch({isSpeedModalVisible}),
  setActiveTab: (activeTab: 'photo' | 'video') => patch({activeTab}),
  setVideoSpeed: (videoSpeed: number) => patch({videoSpeed}),
  setCountdown: (countdown: number | null) => patch({countdown}),
  setIsLayoutMode: (isLayoutMode: boolean) => patch({isLayoutMode}),
  setLayoutImages: (layoutImages: string[]) => patch({layoutImages}),
  setActiveSlotIndex: (activeSlotIndex: number) => patch({activeSlotIndex}),
  selectCreateMode: (selectedCreateMode: CreateMode) => patch({selectedCreateMode}),
  selectLayout: (activeLayout: LayoutType) => patch({activeLayout, layoutImages: [], activeSlotIndex: 0}),
  clearRecordedClips: () => patch({recordedClips: [], recordedClipDurations: []}),
  removeLastRecordedClip: () => {
    if (state.recordedClips.length === 0) return;
    patch({
      recordedClips: state.recordedClips.slice(0, -1),
      recordedClipDurations: state.recordedClipDurations.slice(0, -1),
    });
  },
  resetForFocus: () => patch({isLayoutMode: false, layoutImages: []}),
};

type Store = CreateCameraState & typeof createCameraActions;

export function useCreateCameraStore<T>(selector: (store: Store) => T): T {
  const current = useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state
  );
  return selector({...current, ...createCameraActions});
}

export function getCreateCameraState() {
  return state;
}
