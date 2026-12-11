"use client";

import { useState } from "react";

export function FieldLabel({
  htmlFor,
  children,
  hint,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <label htmlFor={htmlFor} className="font-display text-base font-bold">
        {children}
      </label>
      {hint && <span className="text-sm text-ink-soft">{hint}</span>}
    </div>
  );
}

/** Minus / value / plus control that submits through a hidden input. */
export function Stepper({
  name,
  label,
  min,
  max,
  defaultValue,
  value: controlledValue,
  onChange,
  unit,
}: {
  name: string;
  label: string;
  min: number;
  max: number;
  defaultValue?: number;
  /** Pass `value` + `onChange` to control the stepper from the parent. */
  value?: number;
  onChange?: (value: number) => void;
  unit?: (n: number) => string;
}) {
  const [internalValue, setInternalValue] = useState(defaultValue ?? min);
  const value = controlledValue ?? internalValue;
  const setValue = (update: (v: number) => number) => {
    const next = update(value);
    if (controlledValue === undefined) setInternalValue(next);
    onChange?.(next);
  };

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center rounded-2xl border-2 border-ink bg-paper"
    >
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        onClick={() => setValue((v) => Math.max(min, v - 1))}
        disabled={value <= min}
        aria-label={`Fewer ${label.toLowerCase()}`}
        className="grid h-11 w-11 place-items-center rounded-l-[14px] text-xl font-bold hover:bg-sky disabled:opacity-30"
      >
        −
      </button>
      <output
        aria-live="polite"
        className="min-w-20 border-x-2 border-ink px-3 text-center font-display text-lg font-bold tabular-nums"
      >
        {value}
        {unit && (
          <span className="ml-1 text-sm font-normal text-ink-soft">
            {unit(value)}
          </span>
        )}
      </output>
      <button
        type="button"
        onClick={() => setValue((v) => Math.min(max, v + 1))}
        disabled={value >= max}
        aria-label={`More ${label.toLowerCase()}`}
        className="grid h-11 w-11 place-items-center rounded-r-[14px] text-xl font-bold hover:bg-sky disabled:opacity-30"
      >
        +
      </button>
    </div>
  );
}

/** A radio input styled as a pill chip. */
export function ChipRadio({
  name,
  value,
  defaultChecked,
  children,
  tone = "sun",
}: {
  name: string;
  value: string;
  defaultChecked?: boolean;
  children: React.ReactNode;
  tone?: "sun" | "bubble";
}) {
  const checked =
    tone === "sun" ? "peer-checked:bg-sun" : "peer-checked:bg-bubble";
  return (
    <label className="cursor-pointer">
      <input
        type="radio"
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        className="peer sr-only"
      />
      <span
        className={`inline-block rounded-full border-2 border-ink bg-paper px-3.5 py-1.5 text-sm font-bold transition-colors hover:bg-sky peer-checked:shadow-sticker-sm peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${checked}`}
      >
        {children}
      </span>
    </label>
  );
}
