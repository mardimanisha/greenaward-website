"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { subscribeToNewsletter, type NewsletterState } from "@/lib/actions/newsletter";

const initialState: NewsletterState = { status: "idle" };

export function NewsletterForm() {
  const [state, formAction, pending] = useActionState(subscribeToNewsletter, initialState);

  return (
    <form action={formAction} className="space-y-2" noValidate>
      <label htmlFor="newsletter-email" className="block font-semibold text-white">
        Subscribe to our newsletter
      </label>
      <div className="flex gap-2">
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          aria-invalid={state.status === "error" || undefined}
          aria-describedby="newsletter-status"
          className="h-11 bg-white text-foreground"
        />
        <Button type="submit" variant="ocean" size="xl" className="h-11" disabled={pending}>
          {pending ? "Sending…" : "Subscribe"}
        </Button>
      </div>
      <p id="newsletter-status" role="status" className="min-h-5 text-sm text-sky/90">
        {state.message}
      </p>
    </form>
  );
}
