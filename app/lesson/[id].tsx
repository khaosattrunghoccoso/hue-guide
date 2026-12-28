import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import type { ReactNode } from "react";
import { Linking, ScrollView, StyleSheet, Text, View } from "react-native";

import { LinkPill, VideoCard } from "@/components/CultureCard";
import { HeroImage } from "@/components/HeroImage";
import { NotFound } from "@/components/NotFound";
import { LotusDivider, PageBackdrop, PhotoFrame, WaterFooter } from "@/components/Ornaments";
import { PrimaryButton } from "@/components/PrimaryButton";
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
import { earthUrl, mapsUrl, photoPageUrl, photoUrl } from "@/data/culture";
import { getLesson, t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";

interface StepProps {
  number: number;
  title: string;
  done: boolean;
  children: ReactNode;
}

/** A numbered card whose number becomes a tick once the step is finished. */
function Step({ number, title, done, children }: StepProps) {
  return (
    <View style={[styles.step, shadow.card]}>
      <View className="flex-row items-center gap-3">
        <View style={[styles.disc, done && styles.discDone]}>
          {done ? (
            <Ionicons name="checkmark" size={18} color={colors.neutral.onDark} />
          ) : (
            <Text style={styles.discLabel}>{number}</Text>
          )}
        </View>
        <Text className="h3 flex-1">{title}</Text>
      </View>
      {children}
    </View>
  );
}

/** One craft, song form or dish: watch, read, then answer for the stamp. */
export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lang = useAppStore((state) => state.lang);
  const watched = useAppStore((state) => state.watchedLessonIds.includes(id));
  const read = useAppStore((state) => state.readLessonIds.includes(id));
  const stamped = useAppStore((state) => Boolean(state.stamps[id]));
  const markWatched = useAppStore((state) => state.markWatched);
  const markRead = useAppStore((state) => state.markRead);

  const lesson = getLesson(id);
  if (!lesson) return <NotFound what="topic" id={id} />;

  const { item, name, text, sources } = lesson;
  const { photo, place, eatQuery, videos } = item;
  const unlocked = stamped || (watched && read);

  return (
    <View style={styles.screen}>
      <PageBackdrop />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={shadow.raised}>
            <HeroImage
              source={photo && photoUrl(photo)}
              height={280}
              overlay={
                stamped ? (
                  <>
                    <View />
                    <View style={styles.stampChip}>
                      <Ionicons name="ribbon" size={13} color={colors.neutral.onDark} />
                      <Text style={styles.stampLabel}>{s("stampEarned", lang)}</Text>
                    </View>
                  </>
                ) : undefined
              }
            >
              <View style={styles.heroText}>
                <Text style={styles.heroTitle}>{t(name, lang)}</Text>
              </View>
            </HeroImage>
            <PhotoFrame />
          </View>

          <Text className="body-md text-center">{t(item.summary, lang)}</Text>
          <LotusDivider />

          <Step number={1} title={s("stepWatch", lang)} done={watched}>
            {videos.map((video) => (
              <VideoCard
                key={video.youtubeId}
                video={video}
                lang={lang}
                onPlay={() => markWatched(id)}
              />
            ))}
          </Step>

          <Step number={2} title={s("stepRead", lang)} done={read}>
            {t(text, lang)
              .split("\n\n")
              .map((paragraph) => (
                <Text key={paragraph} className="body-lg">
                  {paragraph}
                </Text>
              ))}
            {!read && (
              <PrimaryButton
                label={s("readDone", lang)}
                icon="checkmark"
                variant="outline"
                onPress={() => markRead(id)}
              />
            )}
          </Step>

          <Step number={3} title={s("stepQuiz", lang)} done={stamped}>
            {!unlocked && (
              <View style={styles.lockedNote}>
                <Ionicons name="lock-closed" size={14} color={colors.neutral.textSecondary} />
                <Text className="caption flex-1">{s("lessonLocked", lang)}</Text>
              </View>
            )}
            {stamped ? (
              <>
                <Text className="body-md">{s("lessonStamped", lang)}</Text>
                <PrimaryButton
                  label={s("openPassport", lang)}
                  icon="ribbon"
                  variant="outline"
                  onPress={() => router.push("/passport")}
                />
              </>
            ) : (
              <PrimaryButton
                label={s("startLessonCheck", lang)}
                icon="ribbon"
                disabled={!unlocked}
                onPress={() => router.push(`/check/${id}`)}
              />
            )}
          </Step>

          {(place || eatQuery) && (
            <View className="gap-2">
              <Text className="h4">{s("visitPlace", lang)}</Text>
              {place && <Text className="caption">{place.name}</Text>}
              <View style={styles.pills}>
                {place && (
                  <>
                    <LinkPill icon="map-outline" label="Google Maps" url={mapsUrl(place.query)} lang={lang} />
                    <LinkPill icon="earth" label="Google Earth" url={earthUrl(place.query)} lang={lang} />
                  </>
                )}
                {eatQuery && (
                  <LinkPill
                    icon="restaurant-outline"
                    label={s("findPlaces", lang)}
                    url={mapsUrl(eatQuery)}
                    lang={lang}
                  />
                )}
              </View>
            </View>
          )}

          <View className="gap-1">
            <Text className="h4">{s("sources", lang)}</Text>
            {sources.map((source) => (
              <Text
                key={source.url}
                accessibilityRole="link"
                className="caption"
                onPress={() => Linking.openURL(source.url)}
              >
                {source.title} ↗
              </Text>
            ))}
            {photo && (
              <Text
                accessibilityRole="link"
                className="caption"
                onPress={() => Linking.openURL(photoPageUrl(photo))}
              >
                {s("photoCredit", lang)}: {photo.author}, {photo.license}, Wikimedia Commons ↗
              </Text>
            )}
          </View>
        </View>

        <WaterFooter />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
  },
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    padding: 16,
    gap: 20,
  },
  // Clears the corner of the photo frame.
  heroText: {
    paddingLeft: 32,
    paddingBottom: 10,
  },
  heroTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.display,
    lineHeight: lineHeight.display,
    letterSpacing: letterSpacing.display,
    color: colors.neutral.onDark,
  },
  // Clears the opposite corner.
  stampChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 26,
    marginRight: 26,
    backgroundColor: colors.primary.gold,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  stampLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.caption,
    color: colors.neutral.onDark,
  },
  step: {
    backgroundColor: colors.neutral.card,
    borderRadius: radius.hero,
    padding: 18,
    gap: 16,
  },
  disc: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary.indigo,
  },
  discDone: {
    backgroundColor: colors.semantic.success,
  },
  discLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.bodySm,
    color: colors.neutral.onDark,
  },
  lockedNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.control,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  pills: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
});
