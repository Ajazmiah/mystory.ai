"use client";

import { createStory } from "@/app/lib/serverActions/createStory";
import { useFormStatus } from "react-dom";
import { ChipRadio, FieldLabel, Stepper } from "../UI/Fields/Fields";

const storyTopics = [
  "Adventure",
  "Friendship",
  "Kindness",
  "Bravery",
  "Animals",
  "Magic",
  "Fantasy",
  "Mystery",
  "Exploration",
  "Journey",
  "Discovery",
  "Dinosaurs",
  "Dragons",
  "Unicorns",
  "Ocean",
  "Forest",
  "Dreams",
  "Wishes",
  "Family",
  "School",
  "Imagination",
  "Creativity",
];

export default function StoryForm() {
  return (
    <form className="space-y-7" action={createStory}>
      <div>
        <FieldLabel htmlFor="mainCharacterName" hint="Optional">
          Who is the hero?
        </FieldLabel>
        <input
          id="mainCharacterName"
          type="text"
          defaultValue="Maya"
          name="mainCharacterName"
          placeholder="Maya, Leo, Captain Zara…"
          className="w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 font-display text-2xl font-bold placeholder:font-normal placeholder:text-cloud focus:bg-bubble-soft focus:outline-none sm:text-3xl"
        />
        <p className="mt-2 text-sm text-ink-soft">
          Leave it empty and we&apos;ll pick a name.
        </p>
      </div>

      <fieldset>
        <legend className="mb-2 font-display text-base font-bold">
          What is it about?
        </legend>
        <div className="flex flex-wrap gap-2">
          {storyTopics.map((topic) => (
            <ChipRadio
              key={topic}
              name="genre"
              value={topic}
              defaultChecked={topic === "Animals"}
              tone="bubble"
            >
              {topic}
            </ChipRadio>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-3">
        <div>
          <FieldLabel>Reader&apos;s age</FieldLabel>
          <Stepper
            name="age"
            label="Age"
            min={3}
            max={12}
            defaultValue={7}
            unit={() => "yrs"}
          />
        </div>
        <div>
          <FieldLabel>Pages</FieldLabel>
          <Stepper
            name="numPages"
            label="Pages"
            min={1}
            max={10}
            defaultValue={1}
          />
        </div>
        <div>
          <FieldLabel>Characters</FieldLabel>
          <Stepper
            name="numCharacters"
            label="Characters"
            min={1}
            max={5}
            defaultValue={2}
          />
        </div>
      </div>

      <div className="flex flex-col-reverse items-stretch gap-4 border-t-2 border-dashed border-cloud pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-soft">
          Stories are written by AI and kept kind and kid-friendly.
        </p>
        <SubmitButton />
      </div>
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      type="submit"
      className="sticker inline-flex items-center justify-center gap-2 rounded-2xl bg-bubble px-6 py-3 font-display text-lg font-bold"
    >
      {pending ? "Writing your story…" : "Write my story"}
    </button>
  );
}
