"use client";

import { Check, ChevronDown, Copy, ExternalLink, Mail } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useI18n } from "@/i18n/client";

const item = "cursor-pointer gap-2.5 px-3 py-2.5 font-medium text-navy";

/**
 * Button to write an email. A plain email link does nothing on a device without an email app, so the
 * visitor can also choose webmail or copy the address. Address and subject are filled in everywhere.
 */
export function ApplyMenu({ label, email, subject }: { label: string; email: string; subject: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const to = encodeURIComponent(email);
  const about = encodeURIComponent(subject);
  const webmail = [
    { name: "Gmail", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${about}` },
    { name: "Outlook", href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${about}` },
  ];

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="inverse" size="xl">
          {label}
          <ChevronDown data-icon="inline-end" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" collisionPadding={16} className="w-64 space-y-0.5 p-1.5">
        <DropdownMenuItem asChild className={item}>
          <a href={`mailto:${email}?subject=${about}`}>
            <Mail aria-hidden="true" />
            {t("Open my email app")}
          </a>
        </DropdownMenuItem>
        {webmail.map(({ name, href }) => (
          <DropdownMenuItem key={name} asChild className={item}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <ExternalLink aria-hidden="true" />
              {t("Write in {name}", { name })}
            </a>
          </DropdownMenuItem>
        ))}
        <DropdownMenuItem
          className={item}
          onSelect={(event) => {
            // Keep the menu open to show that it worked.
            event.preventDefault();
            navigator.clipboard.writeText(email).then(() => setCopied(true), () => {});
          }}
        >
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          <span aria-live="polite">{copied ? t("Address copied") : t("Copy the email address")}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
