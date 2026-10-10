import {StyleSheet} from 'react-native';

export const CAPTURE_BUTTON_CONFIG = {
  SIZE: 78,
  BORDER_WIDTH: 4,
  STROKE_WIDTH: 4,
};

export const CAPTURE_BUTTON_RADIUS = CAPTURE_BUTTON_CONFIG.SIZE / 2;
export const CAPTURE_BUTTON_RING_RADIUS = CAPTURE_BUTTON_RADIUS - CAPTURE_BUTTON_CONFIG.STROKE_WIDTH / 2;
export const CAPTURE_BUTTON_CIRCUMFERENCE = 2 * Math.PI * CAPTURE_BUTTON_RING_RADIUS;

export const createStyles = StyleSheet.create({
  captureButtonOuter: {
    width: CAPTURE_BUTTON_CONFIG.SIZE,
    height: CAPTURE_BUTTON_CONFIG.SIZE,
    borderRadius: CAPTURE_BUTTON_RADIUS,
    borderWidth: CAPTURE_BUTTON_CONFIG.BORDER_WIDTH,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countdownOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  countdownText: {
    fontSize: 120,
    color: '#fff',
    fontWeight: 'bold',
  },
  comingSoonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  comingSoonText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
    textAlign: 'center',
  },
});
