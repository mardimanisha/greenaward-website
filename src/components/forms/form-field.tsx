"use client";

import { useId } from "react";

import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";
import type { FormField } from "@/types/content";

export type FieldValue = string | string[];

const controlClass =
  "mt-1.5 block w-full rounded-lg border border-[#b7c6d4] bg-white px-3.5 text-base text-foreground focus-visible:border-ocean focus-visible:ring-3 focus-visible:ring-ocean/30 focus-visible:outline-none";

interface FormFieldInputProps {
  field: FormField;
  value?: FieldValue;
  onChange: (value: FieldValue) => void;
  className?: string;
}

/** One form field with its label and hint. Checks use the browser's own validation. */
export function FormFieldInput({ field, value = "", onChange, className }: FormFieldInputProps) {
  const { t } = useI18n();
  const id = useId();
  const hintId = field.hint ? `${id}-hint` : undefined;
  const label = (
    <>
      {field.label}
      {field.required && <span aria-hidden="true"> *</span>}
    </>
  );
  const hint = field.hint && (
    <span id={hintId} className="mt-1 block text-[13px] text-muted-foreground">
      {field.hint}
    </span>
  );

  if (field.type === "radio" || field.type === "checkboxes") {
    const multiple = field.type === "checkboxes";
    const selected = Array.isArray(value) ? value : value ? [value] : [];
    return (
      <fieldset className={className} aria-describedby={hintId}>
        <legend className="text-sm font-semibold text-navy">{label}</legend>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {field.options?.map((option) => {
            const checked = selected.includes(option.id);
            return (
              <label
                key={option.id}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border px-4 py-2 text-[15px] has-focus-visible:ring-3 has-focus-visible:ring-ocean/30",
                  checked ? "border-ocean bg-foam font-semibold text-navy" : "border-[#b7c6d4]",
                )}
              >
                <input
                  type={multiple ? "checkbox" : "radio"}
                  name={`${id}-${field.id}`}
                  checked={checked}
                  // A checkbox group needs at least one tick, so only then is each box "required".
                  required={field.required && (!multiple || selected.length === 0)}
                  onChange={() => onChange(multiple ? (checked ? selected.filter((item) => item !== option.id) : [...selected, option.id]) : option.id)}
                  className="size-4 accent-ocean"
                />
                {option.label}
              </label>
            );
          })}
        </div>
        {hint}
      </fieldset>
    );
  }

  const shared = { id, required: field.required, value: String(value), "aria-describedby": hintId };
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
      </label>
      {field.type === "select" ? (
        <select {...shared} onChange={(event) => onChange(event.target.value)} className={cn(controlClass, "h-11")}>
          <option value="">{t("Choose…")}</option>
          {field.options?.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea {...shared} rows={field.rows ?? 5} onChange={(event) => onChange(event.target.value)} className={cn(controlClass, "py-2.5")} />
      ) : (
        <input
          {...shared}
          type={field.type}
          min={field.type === "number" ? 0 : undefined}
          pattern={field.pattern}
          title={field.pattern ? field.hint : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={cn(controlClass, "h-11")}
        />
      )}
      {hint}
    </div>
  );
}
