import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ASSISTANT_FAB_STACK, AssistantFab } from "@/components/AssistantFab";
import { GradientHeader } from "@/components/GradientHeader";
import { HeroImage } from "@/components/HeroImage";
import { PressableScale } from "@/components/PressableScale";
import { getRoutePhoto } from "@/constants/images";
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
import { cultureTopics } from "@/data/culture";
import { routes, t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";

/** How far the progress card rides up over the header's bottom edge. */
const CARD_OVERLAP = 44;

/**
 * Room under the last destination card for the floating assistant.
 *
 * Measures the button *and* its bubble, which is permanent — derived from the
 * component rather than guessed, so resizing either cannot leave the last
 * card's download row stranded underneath. The safe-area inset is added on top
 * at the call site: this screen is outside the tabs, so nothing else is already
 * clearing the bottom edge for it.
 */
const FAB_CLEARANCE = ASSISTANT_FAB_STACK + 24;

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

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + FAB_CLEARANCE },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <GradientHeader overlap={CARD_OVERLAP}>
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

          <PressableScale
            onPress={() => router.push("/destinations")}
            scaleTo={0.985}
            style={[styles.card, shadow.raised]}
          >
            <HeroImage source={getRoutePhoto(routes[0].id)} height={230}>
              <Text style={styles.cardTitle}>{s("heritageTitle", lang)}</Text>

              <View className="flex-row items-center gap-4 mt-1.5">
                <Text style={styles.cardMeta}>
                  {routes.length} {s("destinations", lang).toLowerCase()} · {totalStops}{" "}
                  {s("stopsLabel", lang)}
                </Text>
                <Ionicons name="arrow-forward" size={15} color={colors.neutral.onDark} />
              </View>
            </HeroImage>
          </PressableScale>

          <View className="gap-3">
            <Text className="h3">{s("cultureTitle", lang)}</Text>
            <View style={styles.topics}>
              {cultureTopics.map((topic) => (
                <View key={topic.id} style={styles.topicSlot}>
                  <PressableScale
                    onPress={() => router.push(`/culture/${topic.id}`)}
                    style={[styles.topic, shadow.card]}
                  >
                    <Ionicons name={topic.icon} size={24} color={colors.primary.indigo} />
                    <Text className="h4 text-center">{t(topic.name, lang)}</Text>
                  </PressableScale>
                </View>
              ))}
            </View>
          </View>
        </View>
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
  scroll: {
    // paddingBottom is applied at the call site: it has to include the
    // safe-area inset to clear the floating assistant button.
  },
  body: {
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
  topics: {
    flexDirection: "row",
    gap: 10,
  },
  topicSlot: {
    flex: 1,
  },
  topic: {
    minHeight: 96,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderRadius: radius.card,
    backgroundColor: colors.neutral.card,
  },
  card: {
    borderRadius: radius.hero,
    backgroundColor: colors.neutral.card,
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
