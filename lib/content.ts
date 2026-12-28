import { type CultureItem, type CultureTopic, cultureTopics } from "../data/culture";
import type { Lesson } from "../data/lessons/build";
import { caHueLessons } from "../data/lessons/ca-hue";
import { langNgheLessons } from "../data/lessons/lang-nghe";
import { monAnLessons } from "../data/lessons/mon-an";
import { routes } from "../data/routes";
import type { Lang, Localized, QuizQuestion, Route, Stop } from "@/types/heritage";

export { routes };

/** A culture topic's item with its reading and quiz. Its id keys the stamp. */
export interface CultureLesson extends Lesson {
  id: string;
  name: Localized;
  topic: CultureTopic;
  item: CultureItem;
}

const lessonContent: Record<string, Lesson> = {
  ...caHueLessons,
  ...langNgheLessons,
  ...monAnLessons,
};

export const cultureLessons: CultureLesson[] = cultureTopics.flatMap((topic) =>
  topic.items.map((item) => {
    const id = `${topic.id}.${item.id}`;
    return { ...lessonContent[id], id, name: item.name, topic, item };
  })
);

export function getLesson(id: string): CultureLesson | undefined {
  return cultureLessons.find((lesson) => lesson.id === id);
}

export function getLessons(topicId: string): CultureLesson[] {
  return cultureLessons.filter((lesson) => lesson.topic.id === topicId);
}

/** Anything a stamp can be earned for: a stop on a walk or a culture lesson. */
export interface StampSubject {
  id: string;
  name: Localized;
  quiz: QuizQuestion[];
}

export function getStampSubject(id: string): StampSubject | undefined {
  return getStop(id) ?? getLesson(id);
}

export const totalStops = routes.reduce((sum, route) => sum + route.stops.length, 0);
export const totalStamps = totalStops + cultureLessons.length;

/**
 * Stops of one route, in walking order.
 *
 * Deliberately a function rather than the module-level constant this used to
 * be: a singleton computed at import time is what tied every screen to a single
 * destination.
 */
export function getStops(routeId: string): Stop[] {
  const route = getRoute(routeId);
  return route ? [...route.stops].sort((a, b) => a.order - b.order) : [];
}

export function getRoute(routeId: string): Route | undefined {
  return routes.find((route) => route.id === routeId);
}

/** Stop ids are globally unique, so this needs no route to disambiguate. */
export function getStop(stopId: string): Stop | undefined {
  for (const route of routes) {
    const stop = route.stops.find((candidate) => candidate.id === stopId);
    if (stop) return stop;
  }
  return undefined;
}

/** The destination a stop belongs to — for lock-screen metadata and the guide. */
export function getRouteOfStop(stopId: string): Route | undefined {
  return routes.find((route) => route.stops.some((stop) => stop.id === stopId));
}

export function t(value: Localized, lang: Lang): string {
  return value[lang];
}

/** Stamps earned on one route, out of that route's stops. */
export function routeProgress(routeId: string, stampedIds: string[]): {
  earned: number;
  total: number;
} {
  const stops = getStops(routeId);
  return {
    earned: stops.filter((stop) => stampedIds.includes(stop.id)).length,
    total: stops.length,
  };
}
