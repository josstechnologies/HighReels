import * as React from 'react';
import Svg, {SvgProps, Path} from 'react-native-svg';
export const CGallery = (props: SvgProps) => (
  <Svg fill="none" {...props} viewBox="0 0 20 20">
    <Path
      stroke={props.color || '#121212'}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.25}
      d="M17.5 3v14a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5h14a.5.5 0 0 1 .5.5Z"
    />
    <Path
      stroke={props.color || '#121212'}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.25}
      d="m2.5 13.334 5.833-2.5L17.5 15M13.33 8.333a1.667 1.667 0 1 1 0-3.333 1.667 1.667 0 0 1 0 3.333Z"
    />
  </Svg>
);
