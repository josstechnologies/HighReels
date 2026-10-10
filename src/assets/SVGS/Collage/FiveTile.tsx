import * as React from 'react';
import Svg, {SvgProps, Rect, Path} from 'react-native-svg';
export const FiveTile = (props: SvgProps) => (
  <Svg fill="none" {...props} viewBox="0 0 20 25">
    <Rect width={17.118} height={23} x={1} y={1} stroke={props.color || 'currentColor'} strokeWidth={2} rx={3} />
    <Path stroke={props.color || 'currentColor'} strokeWidth={2} d="M1 9.088h17.118v6.824H1z" />
    <Path stroke={props.color || 'currentColor'} d="M10.39 15.5v9h-1v-9zM10.39.5v9h-1v-9z" />
  </Svg>
);
