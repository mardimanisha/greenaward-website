"use server";

import { defaultLocale, isLocale } from "@/i18n/config";
import { uiMessages } from "@/i18n/messages";
import { createTranslator } from "@/i18n/translator";

export interface NewsletterState {
  status: "idle" | "success" | "error";
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Newsletter sign-up. Validates the address and forwards it to the mailing service set in
 * NEWSLETTER_WEBHOOK_URL. Until that is configured it says so instead of pretending to subscribe.
 * Server Actions cannot read the [lang] segment, so the form sends its locale along.
 */
export async function subscribeToNewsletter(_previous: NewsletterState, formData: FormData): Promise<NewsletterState> {
  const locale = formData.get("locale");
  const t = createTranslator(uiMessages[isLocale(locale) ? locale : defaultLocale]);
  const email = String(formData.get("email") ?? "").trim();
  if (!EMAIL_PATTERN.test(email)) {
    return { status: "error", message: t("Please enter a valid email address.") };
  }

  const endpoint = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!endpoint) {
    return { status: "error", message: t("Newsletter sign-up is not connected yet. Please email {email}.", { email: "info@greenaward.org" }) };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, locale }),
    });
    if (!response.ok) throw new Error(`Newsletter service responded ${response.status}`);
    return { status: "success", message: t("Thank you. Please check your inbox to confirm.") };
  } catch {
    return { status: "error", message: t("Something went wrong. Please try again later.") };
  }
}
