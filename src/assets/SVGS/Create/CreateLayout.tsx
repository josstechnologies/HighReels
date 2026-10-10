import * as React from 'react';
import Svg, {SvgProps, G, Path, Defs, ClipPath} from 'react-native-svg';
/* SVGR has dropped some elements not supported by react-native-svg: filter */
export const CreateLayout = (props: SvgProps) => (
  <Svg width={28} height={28} fill="none" {...props} viewBox="0 0 28 28">
    <G clipPath="url(#a)" filter="url(#b)">
      <Path
        fill="#fff"
        d="M22.293 1H5.629A4.634 4.634 0 0 0 1 5.629v16.664a4.634 4.634 0 0 0 4.629 4.629h16.664a4.634 4.634 0 0 0 4.629-4.63V5.63A4.634 4.634 0 0 0 22.292 1Zm-9.258 24.07H5.63a2.777 2.777 0 0 1-2.777-2.777V5.629a2.777 2.777 0 0 1 2.777-2.777h7.406V25.07Zm12.035-2.777a2.777 2.777 0 0 1-2.777 2.777h-7.406V14.887H25.07v7.406Zm0-9.258H14.887V2.852h7.406a2.777 2.777 0 0 1 2.777 2.777v7.406Z"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h28v28H0z" />
      </ClipPath>
    </Defs>
  </Svg>
);
