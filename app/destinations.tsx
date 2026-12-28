import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HeroImage } from "@/components/HeroImage";
import { OfflineBadge } from "@/components/OfflineBadge";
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
} from "@/constants/theme";
import { routeProgress, routes, t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";
import { useAssetStore } from "@/store/assetStore";
import type { Route } from "@/types/heritage";

/**
 * The walking routes, one level below the home screen.
 *
 * Choosing one sets it as active, and the tabs behind this screen work on
 * whatever is chosen.
 */
export default function DestinationsScreen() {
  const lang = useAppStore((state) => state.lang);
  const stamps = useAppStore((state) => state.stamps);
  const setActiveRoute = useAppStore((state) => state.setActiveRoute);

  const stampedIds = Object.keys(stamps);
  const assetStates = useAssetStates();
  const insets = useSafeAreaInsets();

  const open = (route: Route) => {
    setActiveRoute(route.id);
    router.push("/route");
  };

  return (
    <ScrollView
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 32 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text className="body-md">{s("destinationsIntro", lang)}</Text>

      {routes.map((route, index) => {
        const { earned, total } = routeProgress(route.id, stampedIds);
        const complete = earned === total;

        return (
          <Animated.View
            key={route.id}
            entering={FadeInDown.delay((index + 1) * motion.stagger).duration(
              motion.duration.base
            )}
            style={[styles.card, shadow.raised]}
          >
            <PressableScale onPress={() => open(route)} scaleTo={0.985}>
              <HeroImage
                source={getRoutePhoto(route.id)}
                height={230}
                flatBottom
                overlay={
                  <>
                    <View />
                    <View style={[styles.countChip, complete && styles.countChipDone]}>
                      <Ionicons
                        name="ribbon"
                        size={12}
                        color={complete ? colors.neutral.onDark : colors.primary.gold}
                      />
                      <Text style={styles.countLabel}>
                        {earned}/{total}
                      </Text>
                    </View>
                  </>
                }
              >
                <Text style={styles.cardTitle}>{t(route.name, lang)}</Text>

                <View className="flex-row items-center gap-4 mt-1.5">
                  <View className="flex-row items-center gap-1.5">
                    <Ionicons name="footsteps" size={13} color={colors.neutral.onDark} />
                    <Text style={styles.cardMeta}>
                      {total} {s("stopsLabel", lang)}
                    </Text>
                  </View>

                  <View style={styles.startRow}>
                    <Text style={styles.startLabel}>{s("routeTitle", lang)}</Text>
                    <Ionicons name="arrow-forward" size={13} color={colors.neutral.onDark} />
                  </View>
                </View>
              </HeroImage>
            </PressableScale>

            <OfflineBadge
              state={assetStates.byRoute[route.id] ?? { phase: "absent", progress: 0, bytes: 0 }}
              lang={lang}
              onDownload={() => assetStates.download(route.id)}
              onRemove={() => assetStates.remove(route.id)}
            />
          </Animated.View>
        );
      })}
    </ScrollView>
  );
}

/**
 * Download state for every destination.
 *
 * `revision` is read but unused: the media accessors are synchronous and
 * therefore not reactive, so subscribing to it is what re-renders these cards
 * when a download finishes.
 */
function useAssetStates() {
  const byRoute = useAssetStore((state) => state.byRoute);
  const download = useAssetStore((state) => state.download);
  const remove = useAssetStore((state) => state.remove);
  useAssetStore((state) => state.revision);
  return { byRoute, download, remove };
}

const styles = StyleSheet.create({
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    padding: 16,
    gap: 16,
  },
  card: {
    borderRadius: radius.hero,
    backgroundColor: colors.neutral.card,
    // Keeps the photograph's corners inside the card's, so the footer joins it
    // without a seam.
    overflow: "hidden",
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
  startRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  startLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.caption,
    color: colors.neutral.onDark,
  },
  countChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(11,16,32,0.55)",
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  countChipDone: {
    backgroundColor: colors.primary.gold,
  },
  countLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 12,
    color: colors.neutral.onDark,
  },
});
