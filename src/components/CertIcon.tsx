import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '../theme';

type Kind = 'check' | 'drop' | 'clock';

export function CertIcon({ kind, size = 20 }: { kind: Kind; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9.5" stroke={colors.olive} strokeWidth="1.8" />
      {kind === 'check' ? (
        <Path
          d="M8 12.5L10.8 15.2L16.2 9.5"
          stroke={colors.olive}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {kind === 'drop' ? (
        <Path
          d="M12 6.5C14.5 9.6 16 11.8 16 14C16 16.2 14.2 18 12 18C9.8 18 8 16.2 8 14C8 11.8 9.5 9.6 12 6.5Z"
          fill={colors.olive}
        />
      ) : null}
      {kind === 'clock' ? (
        <Path
          d="M12 7V12L15 14"
          stroke={colors.olive}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      ) : null}
    </Svg>
  );
}
