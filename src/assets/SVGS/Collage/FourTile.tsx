import * as React from 'react';
import Svg, {SvgProps, Rect, Path} from 'react-native-svg';
export const FourTile = (props: SvgProps) => (
  <Svg fill="none" {...props} viewBox="0 0 20 25">
    <Rect width={17.118} height={23} x={1} y={1} stroke={props.color || 'currentColor'} strokeWidth={2} rx={3} />
    <Path stroke={props.color || 'currentColor'} d="M10.39.5v24h-1V.5z" />
    <Path stroke={props.color || 'currentColor'} d="M18.696 13h-18v-1h18z" />
  </Svg>
);
