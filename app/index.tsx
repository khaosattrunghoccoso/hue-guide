import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AssistantFab } from "@/components/AssistantFab";
import { GradientHeader } from "@/components/GradientHeader";
import { HeroImage } from "@/components/HeroImage";
import { PageBackdrop, PhotoFrame, TwinDragons, WaterFooter } from "@/components/Ornaments";
import { PressableScale } from "@/components/PressableScale";
import { type AssetSource, getRoutePhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import {
  colors,
  fontFamily,
  fontSize,
  letterSpacing,
  lineHeight,
  motion,
  radius,
  shadow,
  tabBar,
} from "@/constants/theme";
import { cultureTopics, photoUrl } from "@/data/culture";
import { routes, t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";

/** How far the progress card rides up over the header's bottom edge. */
const CARD_OVERLAP = 44;

/** The centred column on a wide screen. */
const COLUMN = 960;

interface HomeCardProps {
  title: string;
  meta: string;
  photo?: AssetSource;
  onPress: () => void;
}

function HomeCard({ title, meta, photo, onPress }: HomeCardProps) {
  return (
    <View style={styles.slot}>
      <PressableScale onPress={onPress} scaleTo={0.985} style={[styles.card, shadow.raised]}>
        <HeroImage source={photo} height={220}>
          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>{title}</Text>
            <View className="flex-row items-center gap-3 mt-1.5">
              <Text style={styles.cardMeta}>{meta}</Text>
              <Ionicons name="arrow-forward" size={15} color={colors.neutral.onDark} />
            </View>
          </View>
        </HeroImage>
        <PhotoFrame />
      </PressableScale>
    </View>
  );
}

/**
 * The way in.
 *
 * The walking routes sit behind one card, beside the culture topics, so the
 * choice of what kind of visit comes before the choice of where.
 */
export default function HomeScreen() {
  const lang = useAppStore((state) => state.lang);
  const setLang = useAppStore((state) => state.setLang);
  const stamps = useAppStore((state) => state.stamps);

  const stampedIds = Object.keys(stamps);
  const totalStops = routes.reduce((sum, route) => sum + route.stops.length, 0);

  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      {/* The header paints behind the status bar, so its glyphs have to invert. */}
      <StatusBar style="light" />
      <PageBackdrop />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <GradientHeader overlap={CARD_OVERLAP} maxWidth={COLUMN}>
          <View className="flex-row items-start justify-between gap-3">
            <View className="flex-1">
              <Text style={styles.headerTitle}>{s("homeTitle", lang)}</Text>
              <Text style={styles.headerSub}>{s("homeIntro", lang)}</Text>
            </View>

            <PressableScale
              onPress={() => setLang(lang === "vi" ? "en" : "vi")}
              scaleTo={0.92}
              style={styles.langPill}
            >
              <Text style={styles.langLabel}>{lang.toUpperCase()}</Text>
            </PressableScale>
          </View>
        </GradientHeader>

        <View style={styles.body}>
          {/* Lifted over the header's edge. Overlap is the cheapest depth there
              is, and it puts the one number the visitor cares about at the seam
              between the two halves of the screen. */}
          <Animated.View
            entering={FadeInDown.duration(motion.duration.base)}
            style={[styles.summary, shadow.raised, { marginTop: -CARD_OVERLAP }]}
          >
            <View style={styles.summaryIcon}>
              <Ionicons name="ribbon" size={19} color={colors.primary.gold} />
            </View>
            <View className="flex-1">
              <Text className="h4">
                {stampedIds.length}/{totalStops} {s("stamps", lang).toLowerCase()}
              </Text>
              <View style={styles.summaryTrack}>
                <View
                  style={[
                    styles.summaryFill,
                    { width: `${totalStops ? (stampedIds.length / totalStops) * 100 : 0}%` },
                  ]}
                />
              </View>
            </View>
          </Animated.View>

          <TwinDragons />

          <View style={styles.grid}>
            <HomeCard
              title={s("heritageTitle", lang)}
              meta={`${routes.length} ${s("destinations", lang).toLowerCase()} · ${totalStops} ${s("stopsLabel", lang)}`}
              photo={getRoutePhoto(routes[0].id)}
              onPress={() => router.push("/destinations")}
            />
            {cultureTopics.map((topic) => {
              const cover = topic.items.find((item) => item.photo)?.photo;
              const videos = topic.items.reduce((sum, item) => sum + item.videos.length, 0);
              return (
                <HomeCard
                  key={topic.id}
                  title={t(topic.name, lang)}
                  meta={`${topic.items.length} ${s("itemsLabel", lang)} · ${videos} ${s("videosLabel", lang)}`}
                  photo={cover && photoUrl(cover)}
                  onPress={() => router.push(`/culture/${topic.id}`)}
                />
              );
            })}
          </View>
        </View>

        <WaterFooter />
      </ScrollView>

      {/* This screen sits outside the tabs, so it has no floating furniture to
          stack against — it positions the button itself, at the same inset the
          tab bar uses so the two agree wherever the visitor came from. */}
      <View
        style={[styles.fab, { bottom: insets.bottom + tabBar.gap }]}
        pointerEvents="box-none"
      >
        <AssistantFab />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  // Lets the water settle at the foot of a tall screen.
  scroll: {
    flexGrow: 1,
  },
  body: {
    width: "100%",
    maxWidth: COLUMN + 32,
    alignSelf: "center",
    paddingHorizontal: 16,
    gap: 20,
  },
  fab: {
    position: "absolute",
    right: tabBar.inset,
    alignItems: "flex-end",
  },
  headerTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.display,
    lineHeight: lineHeight.display,
    letterSpacing: letterSpacing.display,
    color: colors.neutral.onDark,
  },
  headerSub: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.bodySm,
    lineHeight: lineHeight.bodySm,
    color: colors.neutral.onDarkMuted,
    marginTop: 4,
  },
  langPill: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  langLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.caption,
    color: colors.neutral.onDark,
  },
  summary: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.neutral.card,
    borderRadius: radius.card,
    padding: 14,
  },
  summaryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary.goldWash,
  },
  summaryTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.neutral.surface,
    marginTop: 7,
    overflow: "hidden",
  },
  summaryFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary.gold,
  },
  // Two across where there is room, one on a phone, without measuring the screen.
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  slot: {
    flexGrow: 1,
    flexBasis: 320,
  },
  card: {
    borderRadius: radius.hero,
    backgroundColor: colors.neutral.card,
  },
  // Clears the corner of the photo frame.
  cardText: {
    paddingLeft: 32,
    paddingBottom: 6,
  },
  cardTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.h1,
    lineHeight: lineHeight.h1,
    letterSpacing: letterSpacing.h1,
    color: colors.neutral.onDark,
  },
  cardMeta: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.caption,
    lineHeight: lineHeight.caption,
    color: colors.neutral.onDark,
  },
});
