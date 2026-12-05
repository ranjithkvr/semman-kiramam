import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  Image,
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  UIManager,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import { AppHeader } from '../components/AppHeader';
import { CertIcon } from '../components/CertIcon';
import { ContactModal, type InquiryValues } from '../components/ContactModal';
import { FaqItem } from '../components/FaqItem';
import { Marquee } from '../components/Marquee';
import { PillButton } from '../components/PillButton';
import { ProductCard } from '../components/ProductCard';
import { SunflowerArt } from '../components/SunflowerArt';
import { Toast } from '../components/Toast';
import { BUSINESS } from '../data/business';
import { FAQS } from '../data/faqs';
import { IMAGES } from '../data/images';
import { PRODUCTS } from '../data/products';
import { colors, fonts } from '../theme';
import type { Product } from '../types';
import { mailToUrl, openExternal } from '../utils/links';

const uiManager = UIManager as typeof UIManager & {
  setLayoutAnimationEnabledExperimental?: (enabled: boolean) => void;
};
if (Platform.OS === 'android' && uiManager.setLayoutAnimationEnabledExperimental) {
  uiManager.setLayoutAnimationEnabledExperimental(true);
}

const CERT_BADGES = [
  { kind: 'check', label: 'SMALL-BATCH LAUNCH' },
  { kind: 'drop', label: '100% WOOD-PRESSED' },
  { kind: 'clock', label: 'ZERO CHEMICALS' },
] as const;

const COLLAGE_PHOTOS = [
  { key: 'peanuts', image: IMAGES.peanutsSort, label: 'Hand-selected groundnuts' },
  { key: 'press', image: IMAGES.woodPress, label: 'Traditional wood pressing' },
  { key: 'pour', image: IMAGES.oilPour, label: 'Freshly poured cold-pressed oil' },
] as const;

function CertBadge({ kind, label }: { kind: (typeof CERT_BADGES)[number]['kind']; label: string }) {
  return (
    <View style={styles.certBadge}>
      <CertIcon kind={kind} size={18} />
      <Text style={styles.certLabel}>{label}</Text>
    </View>
  );
}

function LeafMark() {
  return (
    <Svg width={44} height={19} viewBox="0 0 50 21" accessible={false}>
      <Path
        d="M25 18C18 18 7 14 2 5C12 4 20 8 25 16C30 8 38 4 48 5C43 14 32 18 25 18Z"
        fill={colors.olive}
      />
    </Svg>
  );
}

function RouteMap() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 803 495" opacity={0.5}>
        <Path
          d="M170 52L278 44L365 78L460 118L565 130L640 164L606 232L566 292L512 368L452 444L412 478L376 438L334 366L288 286L238 206L182 128L170 52Z"
          fill={colors.beigeDeep}
          stroke={colors.beige}
          strokeWidth="4"
        />
        <Path
          d="M238 206L460 190M288 286L566 292M334 366L512 368"
          stroke={colors.beige}
          strokeWidth="2"
        />
        <Path
          d="M286 226C335 180 398 110 434 156C468 200 388 260 364 218C342 178 430 132 496 248"
          fill="none"
          stroke={colors.red}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="10 10"
        />
        <Circle cx="286" cy="226" r="7" fill={colors.red} />
        <Circle cx="496" cy="248" r="7" fill={colors.red} />
      </Svg>
    </View>
  );
}

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 720;
  const heroTitleSize = Math.min(58, width * 0.112);
  const aboutTitleSize = Math.min(40, width * 0.086);
  const productCellWidth = isWide ? ('32%' as const) : ('48.5%' as const);
  const sunflowerSize = Math.min(170, width * 0.41);
  const bottleSize = Math.min(150, width * 0.36);

  const [contactOpen, setContactOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);

  const openProduct = useCallback((product: Product) => {
    router.push({ pathname: '/order', params: { product: product.id } });
  }, []);

  const toggleFaq = useCallback((index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenFaqs((previous) =>
      previous.includes(index)
        ? previous.filter((value) => value !== index)
        : [...previous, index]
    );
  }, []);

  const handleInquiry = useCallback(async (values: InquiryValues) => {
    const subject = `Semman Kiramam inquiry from ${values.name}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      '',
      'Wanted in the next press:',
      values.project,
    ].join('\n');
    const opened = await openExternal(
      mailToUrl(subject, body),
      `No mail app found. Please write to ${BUSINESS.email}.`
    );
    setToast(
      opened
        ? 'Inquiry ready in your mail app.'
        : `Please write to ${BUSINESS.email}.`
    );
  }, []);

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <AppHeader
            onLeftPress={() => setContactOpen(true)}
            rightLabel="ORDER"
            onRightPress={() => router.push('/order')}
          />

          {/* Hero */}
          <View style={[styles.hero, styles.container]}>
            <View style={styles.certRow}>
              {CERT_BADGES.map((badge) => (
                <CertBadge key={badge.label} kind={badge.kind} label={badge.label} />
              ))}
            </View>

            <Text style={[styles.heroTitle, { fontSize: heroTitleSize, lineHeight: heroTitleSize * 0.97 }]}>
              Your <Text style={styles.accent}>Cold-Pressed</Text>
              {'\n'}Oil & Cashew{'\n'}Collection
            </Text>

            <Text style={[styles.condensedCopy, styles.heroCopy]}>
              A NEW FARM-TO-BOTTLE MILL IN TAMIL NADU — SOURCING FRESH SUNFLOWER,
              GROUNDNUT, AND CASHEW HARVESTS FOR PURER AROMA, THEN WOOD-PRESSING AND
              BOTTLING EVERY FIRST BATCH UNDER ONE ROOF.
            </Text>

            <PillButton
              label="Place an order"
              onPress={() => router.push('/order')}
              style={styles.heroCta}
            />

            <View style={styles.heroArtRow}>
              <View style={styles.heroSunflower}>
                <SunflowerArt size={sunflowerSize} />
              </View>
              <View
                style={[
                  styles.heroBottleWrap,
                  { width: bottleSize, height: bottleSize, borderRadius: bottleSize / 2 },
                ]}
              >
                <View style={styles.heroHalo} />
                <Image
                  source={IMAGES.heroBottle}
                  style={styles.heroBottle}
                  resizeMode="cover"
                  accessibilityLabel="Semman Kiramam cold-pressed oil bottle"
                />
              </View>
            </View>
          </View>

          <Marquee />

          {/* About */}
          <View style={[styles.aboutSection, styles.container]}>
            <RouteMap />
            <Text style={[styles.aboutTitle, { fontSize: aboutTitleSize, lineHeight: aboutTitleSize * 1.04 }]}>
              <Text style={styles.accent}>Starting fresh.</Text>
              {'\n'}Rooted in fresh beginnings.
            </Text>
            <Text style={[styles.condensedCopy, styles.aboutCopy]}>
              WE&apos;RE LAUNCHING SEMMAN KIRAMAM WITH A TIMELESS PROMISE: SOURCE DIRECTLY
              FROM TAMIL NADU FARMERS, SUN-CURE EVERY SUNFLOWER, GROUNDNUT, AND CASHEW
              HARVEST, AND WOOD-PRESS SMALL FRESH BATCHES EVERY WEEK.
            </Text>

            <View style={styles.harvestFrame}>
              <Image
                source={IMAGES.harvestFarm}
                style={styles.photoFill}
                accessibilityLabel="Sunlit groundnut crop growing on a farm"
              />
              <View style={styles.originStamp}>
                <Text style={styles.stampTop}>TAMIL NADU</Text>
                <Text style={styles.stampBottom}>GROWN</Text>
              </View>
            </View>

            <View style={styles.collageRow}>
              {COLLAGE_PHOTOS.map((item, index) => (
                <View
                  key={item.key}
                  style={[
                    styles.collageCard,
                    index === 1 && styles.collageCardLift,
                    index === 2 && styles.collageCardTilt,
                  ]}
                >
                  <Image
                    source={item.image}
                    style={styles.photoFill}
                    accessibilityLabel={item.label}
                  />
                </View>
              ))}
            </View>
          </View>

          {/* Debut collections */}
          <View style={[styles.brandsSection, styles.container]}>
            <Text style={styles.eyebrow}>OUR DEBUT COLLECTIONS</Text>
            <View style={styles.brandRow}>
              <View style={[styles.brandBadge, { backgroundColor: '#F2C84B' }]}>
                <Text style={styles.brandName}>Semman</Text>
                <Text style={[styles.brandSub, { color: '#A93216' }]}>WOOD-PRESS OILS</Text>
              </View>
              <View style={[styles.brandBadge, { backgroundColor: colors.red }]}>
                <Text style={[styles.brandName, { color: colors.cream }]}>Kiramam</Text>
                <Text style={[styles.brandSub, { color: '#FFF2D6' }]}>PANRUTI CASHEWS</Text>
              </View>
            </View>
          </View>

          {/* Showcase */}
          <View style={[styles.showcaseSection, styles.container]}>
            <View style={styles.showcaseCard}>
              <Text style={styles.showcaseTitle}>Our new mill.</Text>
              <Image
                source={IMAGES.showcaseLineup}
                style={styles.showcaseImage}
                resizeMode="cover"
                accessibilityLabel="Four progressive bottle and tin sizes from 250ml to 5 litre"
              />
              <Text style={styles.showcaseTitle}>Your first pour.</Text>
              <Text style={[styles.condensedCopy, styles.showcaseCopy]}>
                EVERY STEP FROM SEED CLEANING TO SLOW MARA CHEKKU PRESSING, NATURAL
                SUN-SETTLING, AND HAND-PACKING HAPPENS AT OUR NEWLY BUILT VILLAGE MILL IN
                PANRUTI. WE&apos;RE OPENING WITH SMALL WEEKLY BATCHES IN 250ML, 500ML, 1L
                BOTTLES, AND 5L FAMILY &amp; WHOLESALE TINS.
              </Text>
            </View>
          </View>

          {/* Positioning */}
          <View style={[styles.clientsSection, styles.container]}>
            <LeafMark />
            <Text style={styles.clientsTitle}>Crafted Fresh for Today&apos;s Kitchens</Text>
            <Text style={[styles.condensedCopy, styles.clientsCopy]}>
              AS A NEW FARM-TO-BOTTLE VENTURE, WE KEEP OUR BATCHES INTENTIONALLY SMALL SO
              NOTHING SITS ON WAREHOUSE SHELVES — SERVING EARLY HOUSEHOLD FAMILIES,
              ORGANIC STORES, AND BOUTIQUE FOOD MAKERS.
            </Text>
          </View>

          {/* Products */}
          <View style={[styles.productsSection, styles.container]}>
            <Text style={styles.productsTitle}>Our launch line</Text>
            <Text style={[styles.condensedCopy, styles.productsSub]}>
              CHOOSE A RETAIL PACK OR SELECT A BULK QUANTITY FOR WHOLESALE ORDERS. PRESSED
              WEEKLY FROM SUNFLOWER, GROUNDNUT, SESAME &amp; COCONUT, WITH FIVE SELECT TRV
              CASHEW PACKS.
            </Text>
            <View style={styles.productsGrid}>
              {PRODUCTS.map((product) => (
                <View
                  key={product.id}
                  style={[styles.productCell, { width: productCellWidth }]}
                >
                  <ProductCard product={product} onPress={openProduct} />
                </View>
              ))}
            </View>
          </View>

          {/* FAQ */}
          <View style={[styles.faqSection, styles.container]}>
            <Text style={styles.faqTitle}>Questions, answered</Text>
            <View style={styles.faqList}>
              {FAQS.map((faq, index) => (
                <FaqItem
                  key={faq.question}
                  faq={faq}
                  isOpen={openFaqs.includes(index)}
                  onToggle={() => toggleFaq(index)}
                />
              ))}
            </View>
          </View>

          {/* CTA */}
          <View style={[styles.ctaSection, styles.container]}>
            <View style={styles.ctaCard}>
              <Image source={IMAGES.oilPour} style={StyleSheet.absoluteFill} />
              <LinearGradient
                colors={['rgba(232, 84, 43, 0.6)', 'rgba(188, 52, 20, 0.86)']}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.ctaContent}>
                <Text style={styles.ctaTitle}>Be part of our first pour</Text>
                <Text style={[styles.condensedCopy, styles.ctaSub]}>
                  RESERVE A FRESH WEEKLY PRESS BATCH OR PLACE A RETAIL OR WHOLESALE ORDER.
                </Text>
                <View style={styles.ctaActions}>
                  <PillButton
                    label="Place an order"
                    variant="cream"
                    onPress={() => router.push('/order')}
                  />
                  <PillButton
                    label="Email us"
                    variant="outlineCream"
                    onPress={() => setContactOpen(true)}
                  />
                </View>
              </View>
            </View>
          </View>

          {/* Footer */}
          <View style={[styles.footer, styles.container]}>
            <View style={styles.footerBlock}>
              <Text style={styles.footerText}>
                {BUSINESS.addressLine1}
                {'\n'}
                {BUSINESS.addressLine2}
              </Text>
              <Text style={styles.footerTagline}>PURE SOURCE, PURE OIL</Text>
            </View>
            <Image source={IMAGES.logo} style={styles.footerLogo} resizeMode="contain" />
            <View style={styles.footerBlock}>
              <Pressable
                onPress={() => openExternal(BUSINESS.phoneHref, 'Could not open the dialer.')}
              >
                <Text style={styles.footerText}>{BUSINESS.phoneDisplay}</Text>
              </Pressable>
              <Pressable
                onPress={() =>
                  openExternal(`mailto:${BUSINESS.email}`, 'Could not open your mail app.')
                }
              >
                <Text style={styles.footerText}>{BUSINESS.email.toUpperCase()}</Text>
              </Pressable>
              <Text style={styles.footerCredit}>COLD PRESSED OIL &amp; CASHEW NUTS</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>

      <ContactModal
        visible={contactOpen}
        onClose={() => setContactOpen(false)}
        onSubmit={handleInquiry}
      />
      <Toast message={toast} onHide={() => setToast(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  safe: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 8,
  },
  container: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  accent: {
    color: colors.red,
  },
  condensedCopy: {
    fontFamily: fonts.condensedSemi,
    fontSize: 14,
    lineHeight: 20.5,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.olive,
  },
  eyebrow: {
    fontFamily: fonts.condensedBold,
    fontSize: 12,
    letterSpacing: 2,
    color: colors.olive,
    opacity: 0.75,
    textAlign: 'center',
  },

  /* Hero */
  hero: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
    alignItems: 'center',
  },
  certRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 16,
  },
  certBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  certLabel: {
    fontFamily: fonts.condensedBold,
    fontSize: 11,
    letterSpacing: 0.9,
    color: colors.olive,
  },
  heroTitle: {
    fontFamily: fonts.display,
    letterSpacing: -1.8,
    textAlign: 'center',
    color: colors.olive,
  },
  heroCopy: {
    maxWidth: 520,
    marginTop: 20,
    textAlign: 'center',
  },
  heroCta: {
    marginTop: 22,
    alignSelf: 'center',
  },
  heroArtRow: {
    width: '100%',
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    gap: 12,
  },
  heroSunflower: {
    transform: [{ rotate: '-6deg' }],
  },
  heroBottleWrap: {
    overflow: 'hidden',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.red,
    backgroundColor: colors.beige,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroHalo: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(244, 178, 62, 0.22)',
  },
  heroBottle: {
    width: '108%',
    height: '108%',
    transform: [{ rotate: '-10deg' }],
  },

  /* About */
  aboutSection: {
    backgroundColor: colors.beige,
    paddingHorizontal: 22,
    paddingTop: 60,
    paddingBottom: 54,
    alignItems: 'center',
    overflow: 'hidden',
  },
  aboutTitle: {
    fontFamily: fonts.display,
    letterSpacing: -1.4,
    textAlign: 'center',
    color: colors.olive,
    zIndex: 2,
  },
  aboutCopy: {
    maxWidth: 480,
    marginTop: 16,
    textAlign: 'center',
    zIndex: 2,
  },
  harvestFrame: {
    width: '100%',
    aspectRatio: 16 / 10,
    borderRadius: 18,
    overflow: 'hidden',
    marginTop: 28,
    backgroundColor: colors.beigeDeep,
  },
  photoFill: {
    width: '100%',
    height: '100%',
  },
  originStamp: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    backgroundColor: colors.cream,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.red,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    transform: [{ rotate: '-7deg' }],
  },
  stampTop: {
    fontFamily: fonts.condensedBold,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.olive,
    textAlign: 'center',
  },
  stampBottom: {
    fontFamily: fonts.condensedBold,
    fontSize: 10,
    letterSpacing: 1,
    color: colors.red,
    textAlign: 'center',
  },
  collageRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
    width: '100%',
  },
  collageCard: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: colors.cream,
    backgroundColor: colors.beigeDeep,
  },
  collageCardLift: {
    transform: [{ rotate: '3deg' }],
  },
  collageCardTilt: {
    transform: [{ rotate: '-3deg' }],
  },

  /* Brands */
  brandsSection: {
    paddingHorizontal: 22,
    paddingVertical: 40,
    alignItems: 'center',
    gap: 18,
  },
  brandRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  brandBadge: {
    minWidth: 158,
    borderRadius: 16,
    borderWidth: 2.5,
    borderColor: colors.espresso,
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: 'center',
  },
  brandName: {
    fontFamily: fonts.display,
    fontSize: 23,
    letterSpacing: -0.6,
    color: colors.espresso,
  },
  brandSub: {
    fontFamily: fonts.condensedBold,
    fontSize: 11,
    letterSpacing: 1.6,
    marginTop: 2,
  },

  /* Showcase */
  showcaseSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  showcaseCard: {
    backgroundColor: colors.red,
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingTop: 42,
    paddingBottom: 36,
    alignItems: 'center',
  },
  showcaseTitle: {
    fontFamily: fonts.display,
    fontSize: 32,
    letterSpacing: -1.3,
    color: colors.cream,
    textAlign: 'center',
  },
  showcaseImage: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 18,
    marginVertical: 20,
  },
  showcaseCopy: {
    color: 'rgba(250, 246, 241, 0.95)',
    textAlign: 'center',
    maxWidth: 520,
  },

  /* Clients */
  clientsSection: {
    paddingHorizontal: 26,
    paddingVertical: 48,
    alignItems: 'center',
    gap: 12,
  },
  clientsTitle: {
    fontFamily: fonts.display,
    fontSize: 27,
    letterSpacing: -1,
    lineHeight: 33,
    textAlign: 'center',
    color: colors.olive,
  },
  clientsCopy: {
    maxWidth: 500,
    textAlign: 'center',
  },

  /* Products */
  productsSection: {
    backgroundColor: colors.beige,
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 48,
    alignItems: 'center',
  },
  productsTitle: {
    fontFamily: fonts.display,
    fontSize: 36,
    letterSpacing: -1.4,
    color: colors.red,
    textAlign: 'center',
  },
  productsSub: {
    marginTop: 10,
    marginBottom: 24,
    maxWidth: 520,
    textAlign: 'center',
  },
  productsGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  productCell: {
    marginBottom: 0,
  },

  /* FAQ */
  faqSection: {
    backgroundColor: colors.beige,
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 56,
  },
  faqTitle: {
    fontFamily: fonts.display,
    fontSize: 32,
    letterSpacing: -1.2,
    color: colors.olive,
    textAlign: 'center',
    marginBottom: 24,
  },
  faqList: {
    gap: 10,
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
  },

  /* CTA */
  ctaSection: {
    paddingHorizontal: 14,
    paddingTop: 28,
    paddingBottom: 24,
  },
  ctaCard: {
    minHeight: 400,
    borderRadius: 30,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 38,
  },
  ctaContent: {
    alignItems: 'center',
    maxWidth: 540,
  },
  ctaTitle: {
    fontFamily: fonts.display,
    fontSize: 40,
    lineHeight: 41,
    letterSpacing: -1.8,
    textAlign: 'center',
    color: colors.cream,
  },
  ctaSub: {
    marginTop: 14,
    marginBottom: 22,
    textAlign: 'center',
    color: 'rgba(250, 246, 241, 0.95)',
    maxWidth: 400,
  },
  ctaActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },

  /* Footer */
  footer: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 20,
    alignItems: 'center',
    gap: 12,
  },
  footerBlock: {
    alignItems: 'center',
    gap: 4,
  },
  footerText: {
    fontFamily: fonts.condensedSemi,
    fontSize: 13.5,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.olive,
    textAlign: 'center',
  },
  footerTagline: {
    fontFamily: fonts.condensedBold,
    fontSize: 13,
    letterSpacing: 1.4,
    color: colors.red,
    textAlign: 'center',
  },
  footerLogo: {
    width: 180,
    height: 100,
  },
  footerCredit: {
    marginTop: 4,
    fontFamily: fonts.condensedBold,
    fontSize: 12.5,
    letterSpacing: 1.2,
    color: colors.red,
    textAlign: 'center',
  },
});
