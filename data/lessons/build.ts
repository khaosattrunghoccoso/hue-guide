import type { Localized, QuizQuestion } from "@/types/heritage";

/** The same words in Vietnamese and English. */
export type Pair = readonly [vi: string, en: string];

interface LessonInput {
  /** Paragraphs of sentences. Questions point back at a sentence by number. */
  paragraphs: Pair[][];
  /**
   * Prompt, four choices with the correct one first, and the number of the
   * sentence (counted from 1 across the whole text) that answers it. The app
   * shuffles the choices each time.
   */
  quiz: [prompt: Pair, options: readonly [Pair, Pair, Pair, Pair], sentence: number][];
  sources: { title: string; url: string }[];
}

export interface Lesson {
  text: Localized;
  quiz: QuizQuestion[];
  sources: LessonInput["sources"];
}

const both = ([vi, en]: Pair): Localized => ({ vi, en });

export function lesson({ paragraphs, quiz, sources }: LessonInput): Lesson {
  const sentences = paragraphs.flat();
  const text = (lang: 0 | 1) =>
    paragraphs.map((paragraph) => paragraph.map((pair) => pair[lang]).join(" ")).join("\n\n");

  return {
    text: { vi: text(0), en: text(1) },
    quiz: quiz.map(([prompt, options, sentence], index) => {
      const evidence = both(sentences[sentence - 1]);
      return {
        id: "q" + (index + 1),
        prompt: both(prompt),
        options: options.map(both),
        correctIndex: 0,
        hint: evidence,
        evidence,
      };
    }),
    sources,
  };
}
