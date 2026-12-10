/**
 * Central asset registry. Every image is bundled by Metro through require(),
 * so screens only ever reference stable keys.
 */
export const IMAGES = {
  logo: require('../../assets/images/logo.png'),
  heroBottle: require('../../assets/images/hero-bottle.jpg'),
  harvestFarm: require('../../assets/images/harvest-farm.jpg'),
  peanutsSort: require('../../assets/images/peanuts-sort.jpg'),
  woodPress: require('../../assets/images/wood-press.jpg'),
  oilPour: require('../../assets/images/oil-pour.jpg'),
  showcaseLineup: require('../../assets/images/showcase-lineup.jpg'),
  ourProcessBg: require('../../assets/images/our-process-bg.jpg'),
  groundnut1l: require('../../assets/images/grounut oil.png'),
  groundnutTin: require('../../assets/images/groundnut-tin.png'),
  groundnutPoster: require('../../assets/images/groundnut-poster.png'),
  qualityGraphic: require('../../assets/images/quality-graphic.png'),
  comparisonGraphic: require('../../assets/images/comparison-graphic.png'),
  cashewJumboHalves: require('../../assets/images/file_00000000044c820ab23af00c4863743a.png'),
  cashewW180: require('../../assets/images/file_0000000089808210aa48e66653b2fb56.png'),
  cashewW240: require('../../assets/images/file_000000001220820abc8d916a276e8d6d.png'),
  cashewW320: require('../../assets/images/file_00000000c9ac8210bd78bed1a752487d.png'),
  cashewNaturalWholes: require('../../assets/images/file_0000000064d88210a5ef2dde2a8ff5f2.png'),
} as const;

export type ImageKey = keyof typeof IMAGES;

export function isImageKey(value?: string): value is ImageKey {
  return !!value && Object.prototype.hasOwnProperty.call(IMAGES, value);
}

export interface GalleryImage {
  key: ImageKey;
  label: string;
}

export const GROUNDNUT_GALLERY: GalleryImage[] = [
  { key: 'groundnut1l', label: '1L plastic bottle' },
  { key: 'groundnutPoster', label: 'Groundnut oil product poster' },
  { key: 'groundnutTin', label: '5L tin can' },
  { key: 'qualityGraphic', label: 'Illustrative quality graphic' },
  { key: 'comparisonGraphic', label: 'Wood-pressed vs refined comparison' },
  { key: 'woodPress', label: 'Traditional wood pressing' },
];

export const QUALITY_GRAPHIC_KEY: ImageKey = 'qualityGraphic';
