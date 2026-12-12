import z from "zod";

// A story row in Supabase
export const storySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  body: z.string().min(1),
});
export type StoryData = z.infer<typeof storySchema>;

// What the model must return when writing a story (Supabase creates the id).
// Built per request so the number of pages always matches what the user picked.
export const storyOutputSchema = (numPages: number) =>
  z.object({
    title: z.string(),
    pages: z.array(z.string()).length(numPages),
  });

// What generateStory hands back: pages joined into one body for the `body` column
export type StoryOutput = { title: string; body: string };

// What the model must return when writing a quiz.
// Root must be an object (structured outputs don't allow a top-level array).
export const quizOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string(),
      options: z.array(z.string()).length(4),
      correct_index: z.int().min(0).max(3),
    })
  ),
});
export type QuizOutput = z.infer<typeof quizOutputSchema>;

// What the model must return when checking a story idea.
export const safetyCheckSchema = z.object({
  isAppropriate: z.boolean(),
  reason: z.string(), // for server logs only, never shown to kids
});
export type SafetyCheck = z.infer<typeof safetyCheckSchema>;
