"use client";

import { createStory } from "@/app/lib/serverActions/createStory";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { ChipRadio, FieldLabel, Stepper } from "../UI/Fields/Fields";
import {
  AUTO_GENRE,
  MAX_DESCRIPTION_LENGTH,
  MAX_PAGES,
  maxCharactersForPages,
} from "@/app/utils/storyLimits";

const characterLabels = ["two", "three", "four", "five"];
const inputClass =
  "w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 font-display text-2xl font-bold placeholder:font-normal placeholder:text-cloud focus:bg-bubble-soft focus:outline-none sm:text-3xl";

// AUTO_GENRE lets the AI work out what the story is about from the story idea.
const storyGenres = [
  AUTO_GENRE,
  "Funny",
  "Sad",
  "Bravery",
  "Friendship",
  "Teacher",
  "Sports",
];

export default function StoryForm() {
  // `state` is whatever createStory last returned; `formAction` submits to it.
  const [state, formAction] = useActionState(createStory, { message: null });
  const [numPages, setNumPages] = useState(1);
  const [numCharacters, setNumCharacters] = useState(1);
  const maxCharacters = maxCharactersForPages(numPages);

  function handlePagesChange(pages: number) {
    setNumPages(pages);
    // Fewer pages can mean fewer allowed characters — trim the extra ones.
    setNumCharacters((c) => Math.min(c, maxCharactersForPages(pages)));
  }

  return (
    <form className="space-y-7" action={formAction}>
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
          className={inputClass}
        />
        <p className="mt-2 text-sm text-ink-soft">
          Leave it empty and we&apos;ll pick a name.
        </p>
      </div>

      {Array.from({ length: numCharacters - 1 }, (_, i) => {
        const id = `characterName${i + 2}`;
        return (
          <div key={id}>
            <FieldLabel htmlFor={id} hint="Optional">
              Character {characterLabels[i]}
            </FieldLabel>
            <input
              id={id}
              type="text"
              name="characterNames"
              placeholder="Pip, Luna, Mr. Whiskers…"
              className={inputClass}
            />
          </div>
        );
      })}

      <div>
        <FieldLabel htmlFor="description" hint="Optional">
          Tell us your story idea
        </FieldLabel>
        <textarea
          id="description"
          name="description"
          rows={3}
          maxLength={MAX_DESCRIPTION_LENGTH}
          placeholder="A shy dragon who is scared of the dark learns to make friends with the stars…"
          className="w-full resize-none rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-lg placeholder:text-cloud focus:bg-bubble-soft focus:outline-none"
        />
        <p className="mt-2 text-sm text-ink-soft">
          A sentence or two is plenty. It also helps other readers find your
          story.
        </p>
      </div>

      <fieldset>
        <legend className="mb-2 font-display text-base font-bold">
          What is it about?
        </legend>
        <div className="flex flex-wrap gap-2">
          {storyGenres.map((genre) => (
            <ChipRadio
              key={genre}
              name="genre"
              value={genre}
              defaultChecked={genre === AUTO_GENRE}
              tone="bubble"
            >
              {genre}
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
            max={MAX_PAGES}
            value={numPages}
            onChange={handlePagesChange}
          />
        </div>
        <div>
          <FieldLabel hint={`Max ${maxCharacters}`}>Characters</FieldLabel>
          <Stepper
            name="numCharacters"
            label="Characters"
            min={1}
            max={maxCharacters}
            value={numCharacters}
            onChange={setNumCharacters}
          />
        </div>
      </div>

      {state.message && (
        <p
          role="alert"
          className="rounded-2xl border-2 border-ink bg-berry-soft p-4 font-bold"
        >
          {state.message}
        </p>
      )}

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
