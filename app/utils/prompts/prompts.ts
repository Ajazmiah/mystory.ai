import {
  QuestionPromptProps,
  SafetyPromptProps,
  StoryPromptProps,
} from "../../types/types";
import {
  buildQuizPrompt,
  buildSafetyPrompt,
  buildStoryPrompt,
  Prompt,
} from "./buildPrompts";

export type { Prompt };

type PromptType = "generateStory" | "generateQuestions" | "checkSafety";

/** Picks the right prompt builder for the job. The prompt text lives in buildPrompts.ts. */
export function getPrompt(type: "generateStory", props: StoryPromptProps): Prompt;
export function getPrompt(type: "generateQuestions", props: QuestionPromptProps): Prompt;
export function getPrompt(type: "checkSafety", props: SafetyPromptProps): Prompt;

export function getPrompt(
  type: PromptType,
  props: StoryPromptProps | QuestionPromptProps | SafetyPromptProps
): Prompt {
  switch (type) {
    case "generateStory":
      return buildStoryPrompt(props as StoryPromptProps);

    case "generateQuestions":
      return buildQuizPrompt(props as QuestionPromptProps);

    case "checkSafety":
      return buildSafetyPrompt(props as SafetyPromptProps);

    default:
      throw new Error("Invalid prompt type");
  }
}
