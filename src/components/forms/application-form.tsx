"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";

import { FormFieldInput, type FieldValue } from "@/components/forms/form-field";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";
import type { ApplicationForm as FormContent, FormField } from "@/types/content";

type Values = Record<string, FieldValue>;

/** `?programme=river-cruise-vessels` or `?subject=inland` preselects that option. */
function valuesFromUrl(form: FormContent, params: URLSearchParams): Values {
  const values: Values = {};
  for (const field of form.steps.flatMap((step) => step.fields)) {
    const value = params.get(field.id);
    if (value && field.type !== "checkboxes" && field.options?.some((option) => option.id === value)) values[field.id] = value;
  }
  return values;
}

/**
 * Multi-step form built from content/forms.ts, with a review step at the end. A one-step form
 * without `next` (the contact form) skips the review.
 *
 * Not connected to a back office yet: the last screen says so and offers the form in use today.
 * To connect it, send `values` from `submit` to a Server Action.
 */
export function ApplicationForm({ form }: { form: FormContent }) {
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const top = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Values>(() => valuesFromUrl(form, searchParams));
  const [current, setCurrent] = useState(0);
  const [done, setDone] = useState(false);

  const isVisible = (field: FormField) => !field.onlyFor || field.onlyFor.includes(String(values.programme ?? ""));
  const steps = form.steps.map((step) => ({ ...step, fields: step.fields.filter(isVisible) }));
  const hasReview = form.next.length > 0;
  const stepTitles = [...steps.map((step) => step.title), ...(hasReview ? [t("Check and send")] : [])];
  const step = steps[current];
  const last = current === stepTitles.length - 1;

  function goTo(index: number) {
    setCurrent(index);
    top.current?.focus();
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!last) return goTo(current + 1);
    setDone(true);
    top.current?.focus();
  }

  const display = (field: FormField) => {
    const value = values[field.id];
    if (!value || value.length === 0) return "–";
    const selected = Array.isArray(value) ? value : [value];
    return field.options ? field.options.filter((option) => selected.includes(option.id)).map((option) => option.label).join(", ") : String(value);
  };

  return (
    <div ref={top} tabIndex={-1} className="scroll-mt-24 rounded-2xl border border-border bg-white p-6 shadow-soft outline-none md:p-8">
      {done ? (
        <div role="status">
          <span className="grid size-12 place-items-center rounded-full bg-lime text-white">
            <Check className="size-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-2xl font-bold">{t("This is where your confirmation will appear")}</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">{t("Nothing was sent, because this website is a design preview. To reach Green Award today, use the current website.")}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="ocean" size="xl">
              <a href={form.currentHref}>{form.currentHref.startsWith("mailto:") ? t("Send an email") : t("Go to the current form")}</a>
            </Button>
            <Button
              variant="outline-navy"
              size="xl"
              onClick={() => {
                setDone(false);
                goTo(0);
              }}
            >
              {t("Back to the form")}
            </Button>
          </div>
        </div>
      ) : (
        <>
          {stepTitles.length > 1 && (
            <ol className="mb-8 flex gap-2" aria-label={t("Steps")}>
              {stepTitles.map((title, index) => (
                <li key={title} aria-current={index === current ? "step" : undefined} className={cn("flex-1 border-t-4 pt-2.5", index <= current ? "border-ocean" : "border-sky")}>
                  <span className={cn("block text-xs font-bold", index <= current ? "text-ocean" : "text-muted-foreground")}>{index + 1}</span>
                  <span className={cn("block text-sm leading-snug font-semibold max-sm:sr-only", index === current ? "text-navy" : "text-muted-foreground")}>{title}</span>
                </li>
              ))}
            </ol>
          )}

          <form onSubmit={submit}>
            <h2 className="text-2xl font-bold">{stepTitles[current]}</h2>
            {step ? (
              <>
                <p className="mt-1 text-sm text-muted-foreground">{t("Fields marked * are required.")}</p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {step.fields.map((field) => (
                    <FormFieldInput
                      key={field.id}
                      field={field}
                      value={values[field.id]}
                      onChange={(value) => setValues((previous) => ({ ...previous, [field.id]: value }))}
                      className={field.half ? undefined : "sm:col-span-2"}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="mt-5 space-y-6">
                {steps.map((item, index) => (
                  <section key={item.title} className="rounded-xl bg-foam p-5">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-bold">{item.title}</h3>
                      <button type="button" onClick={() => goTo(index)} className="text-sm font-semibold text-ocean hover:underline" aria-label={`${t("Change")}: ${item.title}`}>
                        {t("Change")}
                      </button>
                    </div>
                    <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[14rem_1fr]">
                      {item.fields.map((field) => (
                        <div key={field.id} className="contents">
                          <dt className="text-muted-foreground max-sm:mt-1">{field.label}</dt>
                          <dd className="font-medium wrap-anywhere">{display(field)}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
                <label className="flex items-start gap-3 text-[15px]">
                  <input type="checkbox" required className="mt-1 size-4 shrink-0 accent-ocean" />
                  <span>{t("I confirm that this information is correct.")} *</span>
                </label>
              </div>
            )}

            <div className="mt-8 flex flex-wrap justify-between gap-3">
              {current > 0 ? (
                <Button type="button" variant="outline-navy" size="xl" onClick={() => goTo(current - 1)}>
                  <ArrowLeft aria-hidden="true" />
                  {t("Back")}
                </Button>
              ) : (
                <span />
              )}
              <Button type="submit" variant="ocean" size="xl">
                {last ? t("Send") : t("Next")}
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
