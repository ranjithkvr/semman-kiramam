import React from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';

import { colors } from '../theme';

const PETAL_COUNT = 24;

export function SunflowerArt({ size = 200 }: { size?: number }) {
  const petals = Array.from({ length: PETAL_COUNT }, (_, index) => index);

  const seeds: { cx: number; cy: number; r: number; fill: string }[] = [];
  const goldenAngle = (137.508 * Math.PI) / 180;
  for (let n = 1; n <= 130; n += 1) {
    const radius = 5.2 * Math.sqrt(n);
    if (radius > 55) break;
    const theta = n * goldenAngle;
    seeds.push({
      cx: radius * Math.cos(theta),
      cy: radius * Math.sin(theta),
      r: n < 32 ? 2 : 2.5,
      fill: n % 3 === 0 ? '#D18A2E' : '#854B1B',
    });
  }

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 360 360"
      accessible={false}
    >
      <Path
        d="M180 220C176 262 164 306 146 348"
        stroke={colors.olive}
        strokeWidth="12"
        strokeLinecap="round"
      />
      <Path
        d="M176 270C214 250 262 258 290 284C254 304 210 300 176 270Z"
        fill="#6A8C33"
        stroke="#334314"
        strokeWidth="2"
      />
      <Path
        d="M180 300C144 282 100 292 78 318C110 336 150 328 180 300Z"
        fill="#6A8C33"
        stroke="#334314"
        strokeWidth="2"
      />

      <G transform="translate(180, 180)">
        {petals.map((index) => (
          <Path
            key={`back-${index}`}
            d="M0,-60 C14,-98 17,-134 0,-156 C-17,-134 -14,-98 0,-60 Z"
            fill="#F2AC29"
            stroke="#B84B0E"
            strokeWidth="1"
            transform={`rotate(${(index * 360) / PETAL_COUNT + 7.5})`}
          />
        ))}
        {petals.map((index) => (
          <Path
            key={`front-${index}`}
            d="M0,-58 C16,-94 18,-128 0,-148 C-18,-128 -16,-94 0,-58 Z"
            fill="#F6B93B"
            stroke="#C95A10"
            strokeWidth="1"
            transform={`rotate(${(index * 360) / PETAL_COUNT})`}
          />
        ))}
        <Circle cx="0" cy="0" r="58" fill="#3E200B" stroke="#9C4D15" strokeWidth="3" />
        {seeds.map((seed, index) => (
          <Circle
            key={index}
            cx={seed.cx}
            cy={seed.cy}
            r={seed.r}
            fill={seed.fill}
            opacity={0.85}
          />
        ))}
      </G>
    </Svg>
  );
}
