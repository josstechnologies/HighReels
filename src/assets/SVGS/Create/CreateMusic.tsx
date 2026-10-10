import * as React from 'react';
import Svg, {SvgProps, Path} from 'react-native-svg';
export const CreateMusic = (props: SvgProps) => (
  <Svg width={20} height={20} fill="none" {...props} viewBox="0 0 20 20">
    <Path
      fill="#fff"
      d="M8.328 17.5h-.833c-.92 0-1.667-.746-1.667-1.667V15c0-.92.746-1.667 1.667-1.667h2.5v-10l4.167-.833v3.333l-4.167.834v9.166c0 .92-.746 1.667-1.667 1.667Z"
    />
    <Path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M9.995 13.333v2.5c0 .92-.746 1.667-1.667 1.667h-.833c-.92 0-1.667-.746-1.667-1.667V15c0-.92.746-1.667 1.667-1.667h2.5Zm0 0V6.667m0 0V3.333l4.167-.833v3.333l-4.167.834Z"
    />
  </Svg>
);
