import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/link";
import type { Link as LinkType } from "@/types/content";

type ButtonProps = React.ComponentProps<typeof Button>;

interface ActionLinkProps {
  link: LinkType;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  arrow?: boolean;
  className?: string;
}

/** A Next.js link styled as a shadcn Button, with an optional trailing arrow. */
export function ActionLink({ link, variant = "ocean", size = "xl", arrow = true, className }: ActionLinkProps) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link href={link.href}>
        {link.label}
        {arrow && <ArrowRight data-icon="inline-end" aria-hidden="true" />}
      </Link>
    </Button>
  );
}
