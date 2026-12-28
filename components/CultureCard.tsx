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
import { colors, fontFamily, fontSize, radius, shadow } from "@/constants/theme";
import {
  type CultureItem,
  type CultureVideo,
  earthUrl,
  mapsUrl,
  photoPageUrl,
  photoUrl,
} from "@/data/culture";
import { t } from "@/lib/content";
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
}

/** A still until tapped, so a page of videos does not load a page of players. */
function VideoCard({ video, lang }: VideoCardProps) {
  const [open, setOpen] = useState(false);
  const narration = useNarration();

  const play = () => {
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
  item: CultureItem;
  lang: Lang;
}

export function CultureCard({ item, lang }: CultureCardProps) {
  const { photo, place, eatQuery, source } = item;

  return (
    <View style={[styles.card, shadow.raised]}>
      {photo && (
        <View>
          <HeroImage source={photoUrl(photo)} height={220} flatBottom />
          <PhotoFrame />
        </View>
      )}

      <View style={styles.body}>
        <View className="gap-1">
          <Text className="h2">{t(item.name, lang)}</Text>
          <Text className="body-md">{t(item.summary, lang)}</Text>
        </View>

        {place && (
          <View className="gap-2">
            <View className="flex-row items-center gap-1.5">
              <Ionicons name="location" size={14} color={colors.neutral.textSecondary} />
              <Text className="caption flex-1">{place.name}</Text>
            </View>
            <View style={styles.pills}>
              <LinkPill icon="map-outline" label="Google Maps" url={mapsUrl(place.query)} lang={lang} />
              <LinkPill icon="earth" label="Google Earth" url={earthUrl(place.query)} lang={lang} />
            </View>
          </View>
        )}

        {eatQuery && (
          <View style={styles.pills}>
            <LinkPill
              icon="restaurant-outline"
              label={s("findPlaces", lang)}
              url={mapsUrl(eatQuery)}
              lang={lang}
            />
          </View>
        )}

        {item.videos.map((video) => (
          <VideoCard key={video.youtubeId} video={video} lang={lang} />
        ))}

        <View className="gap-1">
          {photo && (
            <Text className="caption" onPress={() => Linking.openURL(photoPageUrl(photo))}>
              {s("photoCredit", lang)}: {photo.author}, {photo.license}, Wikimedia Commons
            </Text>
          )}
          {source && (
            <Text className="caption" onPress={() => Linking.openURL(source.url)}>
              {s("sources", lang)}: {source.title}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.hero,
    backgroundColor: colors.neutral.card,
    overflow: "hidden",
  },
  body: {
    padding: 18,
    gap: 18,
  },
  pills: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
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
