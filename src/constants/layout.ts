import {SVGS} from '@/assets';

export type LayoutType = 'four' | 'threeVer' | 'three' | 'two' | 'five' | 'six';

export const LAYOUTS: {id: LayoutType; icon: any}[] = [
  {id: 'four', icon: SVGS.FourTile},
  {id: 'threeVer', icon: SVGS.ThreeVerTile},
  {id: 'three', icon: SVGS.ThreeTile},
  {id: 'two', icon: SVGS.TwoTile},
  {id: 'five', icon: SVGS.FiveTile},
  {id: 'six', icon: SVGS.SixTile},
];

export const getSlotCount = (layout: LayoutType): number => {
  switch (layout) {
    case 'two':
      return 2;
    case 'three':
    case 'threeVer':
      return 3;
    case 'four':
      return 4;
    case 'five':
      return 5;
    case 'six':
      return 6;
    default:
      return 4;
  }
};

export const getCameraFrame = (layout: LayoutType, index: number, W: number, H: number) => {
  switch (layout) {
    case 'four':
      return {width: W / 2, height: H / 2, left: index % 2 === 0 ? 0 : W / 2, top: index < 2 ? 0 : H / 2};
    case 'two':
      return {width: W, height: H / 2, left: 0, top: index === 0 ? 0 : H / 2};
    case 'threeVer':
      return {width: W, height: H / 3, left: 0, top: index * (H / 3)};
    case 'three':
      if (index === 0) return {width: W, height: H / 2, left: 0, top: 0};
      if (index === 1) return {width: W / 2, height: H / 2, left: 0, top: H / 2};
      if (index === 2) return {width: W / 2, height: H / 2, left: W / 2, top: H / 2};
      break;
    case 'five':
      if (index === 1) return {width: W / 2, height: H / 3, left: 0, top: 0};
      if (index === 2) return {width: W / 2, height: H / 3, left: W / 2, top: 0};
      if (index === 0) return {width: W, height: H / 3, left: 0, top: H / 3};
      if (index === 3) return {width: W / 2, height: H / 3, left: 0, top: (2 * H) / 3};
      if (index === 4) return {width: W / 2, height: H / 3, left: W / 2, top: (2 * H) / 3};
      break;
    case 'six': {
      const row = Math.floor(index / 2);
      const col = index % 2;
      return {width: W / 2, height: H / 3, left: col * (W / 2), top: row * (H / 3)};
    }
  }
  return {width: W, height: H, left: 0, top: 0};
};
