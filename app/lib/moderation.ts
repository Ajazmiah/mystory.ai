import "server-only";
import { openai } from "./openai";

/**
 * Asks OpenAI's (free) Moderation API whether any of these texts are harmful:
 * violence, sexual content, hate, self-harm, harassment, etc.
 * Throws if the API can't be reached, so the caller decides what to do.
 */
export async function isFlagged(texts: string[]): Promise<boolean> {
  const toCheck = texts.map((text) => text.trim()).filter(Boolean);
  if (toCheck.length === 0) return false; // nothing typed → nothing to check

  const response = await openai.moderations.create({
    model: "omni-moderation-latest",
    input: toCheck, // one call, one result per text
  });

  return response.results.some((result) => result.flagged);
}
