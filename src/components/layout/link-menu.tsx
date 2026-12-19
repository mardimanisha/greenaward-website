import { ChevronDown } from "lucide-react";
import { Link } from "@/i18n/link";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { Link as LinkType } from "@/types/content";

type ButtonProps = React.ComponentProps<typeof Button>;

interface LinkMenuProps {
  label: string;
  links: LinkType[];
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  icon?: React.ReactNode;
}

/** A button that opens a list of links (used for Apply and Login). */
export function LinkMenu({ label, links, variant = "ocean", size = "lg", className, icon }: LinkMenuProps) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant={variant} size={size} className={className}>
          {icon}
          {label}
          <ChevronDown data-icon="inline-end" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 p-1.5">
        {links.map((link) => (
          <DropdownMenuItem key={link.label} asChild className="cursor-pointer flex-col items-start gap-0 px-3 py-2">
            <Link href={link.href}>
              <span className="font-semibold text-navy">{link.label}</span>
              {link.description && <span className="text-xs text-muted-foreground">{link.description}</span>}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
