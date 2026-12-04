import z from "zod";

// A story row in Supabase
export const storySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  body: z.string().min(1),
});
export type StoryData = z.infer<typeof storySchema>;

// What the model must return when writing a story (Supabase creates the id)
export const storyOutputSchema = z.object({
  title: z.string(),
  body: z.string(),
});
export type StoryOutput = z.infer<typeof storyOutputSchema>;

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
