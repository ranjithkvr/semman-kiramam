import React from 'react';
import Svg, { Circle, Ellipse, Path, Rect, Text as SvgText } from 'react-native-svg';

import type { Product } from '../types';

type ArtworkProduct = Pick<Product, 'type' | 'fill' | 'labelBg' | 'accent'>;

interface ProductArtworkProps {
  product: ArtworkProduct;
  size?: number;
}

/**
 * Vector pack illustrations for the three pack families. Drawn with
 * react-native-svg so they stay crisp at any size and follow the catalog palette.
 */
export function ProductArtwork({ product, size = 130 }: ProductArtworkProps) {
  const height = Math.round((size * 150) / 110);
  const { type, fill, labelBg, accent } = product;

  return (
    <Svg width={size} height={height} viewBox="0 0 110 150" accessible={false}>
      {type === 'tin' ? (
        <>
          <Rect x="26" y="10" width="16" height="8" rx="2" fill="#8C867A" />
          <Path
            d="M68 12C68 7 76 7 76 12V18H68V12Z"
            stroke="#7A7469"
            strokeWidth="2.5"
          />
          <Rect
            x="18"
            y="18"
            width="74"
            height="122"
            rx="8"
            fill={fill}
            stroke="#3A220E"
            strokeWidth="2.5"
          />
          <Rect
            x="25"
            y="38"
            width="60"
            height="82"
            rx="6"
            fill={labelBg}
            stroke={accent}
            strokeWidth="2"
          />
          <SvgText
            x="55"
            y="66"
            textAnchor="middle"
            fill="#3A220E"
            fontWeight="800"
            fontSize="10"
          >
            SEMMAN
          </SvgText>
          <SvgText
            x="55"
            y="78"
            textAnchor="middle"
            fill={accent}
            fontWeight="700"
            fontSize="9"
            letterSpacing="1"
          >
            KIRAMAM
          </SvgText>
          <Circle cx="55" cy="99" r="10" fill={accent} opacity="0.9" />
          <Path
            d="M55 92C58 96 60 99 60 101.5C60 104 57.8 106 55 106C52.2 106 50 104 50 101.5C50 99 52 96 55 92Z"
            fill="#FAF6F1"
          />
        </>
      ) : null}

      {type === 'jar' ? (
        <>
          <Rect
            x="30"
            y="14"
            width="50"
            height="14"
            rx="4"
            fill="#7D522D"
            stroke="#3A220E"
            strokeWidth="2.4"
          />
          <Rect
            x="22"
            y="28"
            width="66"
            height="112"
            rx="18"
            fill={fill}
            stroke="#3A220E"
            strokeWidth="2.5"
          />
          <Circle cx="42" cy="46" r="7" fill="#F5E6C8" opacity="0.8" />
          <Circle cx="67" cy="52" r="8" fill="#F5E6C8" opacity="0.8" />
          <Circle cx="54" cy="122" r="7" fill="#F5E6C8" opacity="0.8" />
          <Rect
            x="26"
            y="54"
            width="58"
            height="58"
            rx="6"
            fill={labelBg}
            stroke={accent}
            strokeWidth="2"
          />
          <SvgText
            x="55"
            y="75"
            textAnchor="middle"
            fill="#3A220E"
            fontWeight="800"
            fontSize="9.5"
          >
            SEMMAN
          </SvgText>
          <SvgText
            x="55"
            y="87"
            textAnchor="middle"
            fill={accent}
            fontWeight="700"
            fontSize="8.5"
            letterSpacing="1"
          >
            CASHEWS
          </SvgText>
          <Path
            d="M45 98C47 93 54 93 55 97C56 101 51 105 47 103"
            stroke={accent}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <Path
            d="M59 99C61 94 67 94 68 98C69 102 64 106 60 104"
            stroke="#4C5520"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      ) : null}

      {type === 'bottle' ? (
        <>
          <Rect
            x="43"
            y="8"
            width="24"
            height="11"
            rx="3"
            fill="#C79C69"
            stroke="#3A220E"
            strokeWidth="2.2"
          />
          <Path
            d="M44 19H66V40C66 47 78 52 78 65V130C78 136 73 141 67 141H43C37 141 32 136 32 130V65C32 52 44 47 44 40V19Z"
            fill={fill}
            stroke="#3A220E"
            strokeWidth="2.5"
          />
          <Path
            d="M39 66C39 58 45 53 45 53"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <Rect
            x="34"
            y="68"
            width="42"
            height="54"
            rx="4"
            fill={labelBg}
            stroke={accent}
            strokeWidth="1.8"
          />
          <SvgText
            x="55"
            y="86"
            textAnchor="middle"
            fill="#3A220E"
            fontWeight="800"
            fontSize="8.2"
          >
            SEMMAN
          </SvgText>
          <SvgText
            x="55"
            y="96"
            textAnchor="middle"
            fill={accent}
            fontWeight="700"
            fontSize="7.4"
            letterSpacing="0.8"
          >
            KIRAMAM
          </SvgText>
          <Rect x="34" y="108" width="42" height="8" fill={accent} />
          <Ellipse cx="44" cy="120" rx="3" ry="9" fill="rgba(255,255,255,0.22)" />
        </>
      ) : null}
    </Svg>
  );
}
