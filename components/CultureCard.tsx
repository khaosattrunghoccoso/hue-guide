import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useState } from "react";
import { Alert, Linking, StyleSheet, Text, View } from "react-native";

import { HeroImage } from "@/components/HeroImage";
import { useNarration } from "@/components/NarrationProvider";
import { PhotoFrame } from "@/components/Ornaments";
import { canEmbedPanorama, PanoramaFrame } from "@/components/PanoramaFrame";
import { PressableScale } from "@/components/PressableScale";
import { s } from "@/constants/strings";
import {
  colors,
  fontFamily,
  fontSize,
  letterSpacing,
  lineHeight,
  radius,
  shadow,
} from "@/constants/theme";
import { type CultureVideo, photoUrl } from "@/data/culture";
import { type CultureLesson, t } from "@/lib/content";
import type { Lang } from "@/types/heritage";

interface LinkPillProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  url: string;
  lang: Lang;
}

export function LinkPill({ icon, label, url, lang }: LinkPillProps) {
  return (
    <PressableScale
      accessibilityRole="link"
      onPress={() => Linking.openURL(url).catch(() => Alert.alert(s("linkError", lang)))}
      style={styles.pill}
    >
      <Ionicons name={icon} size={15} color={colors.primary.indigo} />
      <Text style={styles.pillLabel}>{label}</Text>
    </PressableScale>
  );
}

interface VideoCardProps {
  video: CultureVideo;
  lang: Lang;
  onPlay?: () => void;
}

/** A still until tapped, so a page of videos does not load a page of players. */
export function VideoCard({ video, lang, onPlay }: VideoCardProps) {
  const [open, setOpen] = useState(false);
  const narration = useNarration();

  const play = () => {
    onPlay?.();
    if (narration.playing && narration.activeStopId) narration.toggle(narration.activeStopId);
    if (canEmbedPanorama) setOpen(true);
    else {
      Linking.openURL(`https://www.youtube.com/watch?v=${video.youtubeId}`).catch(() =>
        Alert.alert(s("linkError", lang))
      );
    }
  };

  return (
    <View className="gap-2">
      <View style={styles.video}>
        {open ? (
          <PanoramaFrame
            url={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            height="100%"
          />
        ) : (
          <PressableScale
            onPress={play}
            scaleTo={0.985}
            style={styles.poster}
            accessibilityLabel={`${s("playVideo", lang)}: ${video.title}`}
          >
            <Image
              source={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
            />
            <View style={styles.playButton}>
              <Ionicons name="play" size={24} color={colors.neutral.onDark} />
            </View>
          </PressableScale>
        )}
      </View>
      <View>
        <Text className="h4">{video.title}</Text>
        <Text className="caption">YouTube · {video.channel}</Text>
      </View>
    </View>
  );
}

interface CultureCardProps {
  lesson: CultureLesson;
  lang: Lang;
  stamped: boolean;
  onPress: () => void;
}

/** The way into one lesson, laid out like a destination's card. */
export function CultureCard({ lesson, lang, stamped, onPress }: CultureCardProps) {
  const { photo, videos } = lesson.item;

  return (
    <PressableScale onPress={onPress} scaleTo={0.985} style={[styles.card, shadow.raised]}>
      <HeroImage
        source={photo && photoUrl(photo)}
        height={230}
        overlay={
          <>
            <View />
            <View style={[styles.stampChip, stamped && styles.stampChipDone]}>
              <Ionicons
                name="ribbon"
                size={12}
                color={stamped ? colors.neutral.onDark : colors.primary.gold}
              />
              <Text style={styles.stampLabel}>
                {s(stamped ? "stampEarned" : "notEarnedYet", lang)}
              </Text>
            </View>
          </>
        }
      >
        <View style={styles.cardText}>
          <Text style={styles.cardTitle}>{t(lesson.name, lang)}</Text>
          <View className="flex-row items-center gap-1.5 mt-1.5">
            <Ionicons name="logo-youtube" size={13} color={colors.neutral.onDark} />
            <Text style={styles.cardMeta}>
              {videos.length} {s("videosLabel", lang)} · {lesson.quiz.length} {s("questionsLabel", lang)}
            </Text>
            <Ionicons name="arrow-forward" size={14} color={colors.neutral.onDark} />
          </View>
        </View>
      </HeroImage>
      <PhotoFrame />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.hero,
    backgroundColor: colors.neutral.card,
    overflow: "hidden",
  },
  // Both clear the corners of the photo frame.
  cardText: {
    paddingLeft: 32,
    paddingBottom: 6,
  },
  stampChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 24,
    marginRight: 24,
    backgroundColor: "rgba(11,16,32,0.55)",
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  stampChipDone: {
    backgroundColor: colors.primary.gold,
  },
  stampLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.caption,
    color: colors.neutral.onDark,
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
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: radius.pill,
    backgroundColor: colors.neutral.surface,
  },
  pillLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.bodySm,
    color: colors.neutral.textPrimary,
  },
  video: {
    aspectRatio: 16 / 9,
    borderRadius: radius.panel,
    overflow: "hidden",
    backgroundColor: colors.neutral.surface,
  },
  poster: {
    width: "100%",
    aspectRatio: 16 / 9,
    alignItems: "center",
    justifyContent: "center",
  },
  playButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    paddingLeft: 3,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary.indigo,
  },
});
