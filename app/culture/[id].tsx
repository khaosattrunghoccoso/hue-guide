import { router, Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { CultureCard, LinkPill } from "@/components/CultureCard";
import { NotFound } from "@/components/NotFound";
import { LotusDivider, NameBoard, PageBackdrop, WaterFooter } from "@/components/Ornaments";
import { s } from "@/constants/strings";
import { getCultureTopic } from "@/data/culture";
import { getLessons, t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";

export default function CultureScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lang = useAppStore((state) => state.lang);
  const stamps = useAppStore((state) => state.stamps);
  const topic = getCultureTopic(id);

  if (!topic) return <NotFound what="topic" id={id} />;

  return (
    <View style={styles.screen}>
      <PageBackdrop />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Stack.Screen options={{ title: t(topic.name, lang) }} />

        <View style={styles.content}>
          <View className="gap-3">
            <NameBoard title={t(topic.name, lang)} />
            <Text className="body-md text-center">{t(topic.intro, lang)}</Text>
          </View>

          <LotusDivider />

          {getLessons(topic.id).map((lesson) => (
            <CultureCard
              key={lesson.id}
              lesson={lesson}
              lang={lang}
              stamped={Boolean(stamps[lesson.id])}
              onPress={() => router.push(`/lesson/${lesson.id}`)}
            />
          ))}

          {topic.channels.length > 0 && (
            <View className="gap-2">
              <Text className="h3">{s("youtubeChannels", lang)}</Text>
              <View style={styles.channels}>
                {topic.channels.map((channel) => (
                  <LinkPill
                    key={channel.url}
                    icon="logo-youtube"
                    label={channel.name}
                    url={channel.url}
                    lang={lang}
                  />
                ))}
              </View>
            </View>
          )}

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
    gap: 22,
  },
  channels: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
});
