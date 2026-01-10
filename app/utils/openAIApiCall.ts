import {openai} from '../lib/openai'

export const callOpenAi = async (prompt:string, max_output_tokens=900) => {
    const response = await openai.responses.create({
        model: "gpt-4.1-mini",
        input: prompt,
        max_output_tokens,
        temperature: 0.9,
      });

      return response
}