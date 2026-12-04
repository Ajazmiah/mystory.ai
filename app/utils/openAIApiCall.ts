import type { ZodType } from "zod";
import { zodTextFormat } from "openai/helpers/zod";
import { openai } from "../lib/openai";

type CallOptions<T extends ZodType> = {
  instructions: string;
  input: string;
  schema: T;
  schemaName: string;
  maxOutputTokens?: number;
};

export async function callOpenAi<T extends ZodType>({
  instructions,
  input,
  schema,
  schemaName,
  maxOutputTokens = 900,
}: CallOptions<T>) {
  const response = await openai.responses.parse({
    model: "gpt-4.1-mini",
    instructions,
    input,
    max_output_tokens: maxOutputTokens,
    temperature: 0.9,
    text: { format: zodTextFormat(schema, schemaName) },
  });

  if (response.status === "incomplete") {
    throw new Error(`OpenAI response incomplete: ${response.incomplete_details?.reason}`);
  }
  if (!response.output_parsed) {
    throw new Error("OpenAI returned no parsed output (possibly a refusal)");
  }
  return response.output_parsed; // typed as z.infer<T>
}
