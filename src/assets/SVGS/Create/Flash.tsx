import * as React from 'react';
import Svg, {SvgProps, G, Path, Defs, ClipPath} from 'react-native-svg';
export const Flash = (props: SvgProps) => (
  <Svg width={28} height={28} fill="none" {...props} viewBox="0 0 28 28">
    <G clipPath="url(#a)">
      <Path
        fill="#fff"
        d="M26.008 27.658a1.163 1.163 0 0 0 1.65 0 1.165 1.165 0 0 0 0-1.65l-8.141-8.14 3.524-5.035a1.46 1.46 0 0 0-1.167-2.333h-6.306l1.05-8.87c.003-.034.006-.138.006-.172A1.459 1.459 0 0 0 15.167 0c-.458 0-.894.22-1.193.62L9.262 7.612 1.992.342a1.165 1.165 0 1 0-1.65 1.65l25.666 25.666ZM4.958 14a1.46 1.46 0 0 0 1.167 2.333h5.153l-1.064 10.058A1.46 1.46 0 0 0 11.667 28c.457 0 .893-.22 1.183-.608l4.29-6.129-10.202-10.2L4.958 14Z"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h28v28H0z" />
      </ClipPath>
    </Defs>
  </Svg>
);
