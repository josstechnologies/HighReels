import * as React from 'react';
import Svg, {SvgProps, G, Path, Defs, ClipPath} from 'react-native-svg';
/* SVGR has dropped some elements not supported by react-native-svg: filter */
export const VideoSize = (props: SvgProps) => (
  <Svg width={28} height={28} fill="none" {...props} viewBox="0 0 28 28">
    <G clipPath="url(#a)">
      <Path
        fill="#fff"
        d="M27.298 17.796a.95.95 0 0 0-.95-.95H18.75a1.9 1.9 0 0 0-1.9 1.9v7.598a.95.95 0 0 0 1.9 0v-6.25l6.924 6.924a.949.949 0 1 0 1.349-1.339l-6.934-6.934h6.26a.95.95 0 0 0 .95-.95ZM.704 10.198a.95.95 0 0 0 .95.95h7.598a1.9 1.9 0 0 0 1.9-1.9V1.648a.949.949 0 1 0-1.9 0v6.26L2.328.983a.95.95 0 1 0-1.349 1.34l6.934 6.923h-6.26a.95.95 0 0 0-.95.95Z"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h28v28H0z" />
      </ClipPath>
    </Defs>
  </Svg>
);
