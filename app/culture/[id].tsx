import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CultureCard, LinkPill } from "@/components/CultureCard";
import { NotFound } from "@/components/NotFound";
import { s } from "@/constants/strings";
import { getCultureTopic } from "@/data/culture";
import { t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";

export default function CultureScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lang = useAppStore((state) => state.lang);
  const insets = useSafeAreaInsets();
  const topic = getCultureTopic(id);

  if (!topic) return <NotFound what="topic" id={id} />;

  return (
    <ScrollView
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 32 }]}
      showsVerticalScrollIndicator={false}
    >
      <Stack.Screen options={{ title: t(topic.name, lang) }} />

      <View className="gap-1">
        <Text className="display">{t(topic.name, lang)}</Text>
        <Text className="body-md">{t(topic.intro, lang)}</Text>
      </View>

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

      {topic.items.map((item) => (
        <CultureCard key={item.id} item={item} lang={lang} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
