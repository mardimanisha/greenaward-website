import { ActionLink } from "@/components/shared/action-link";
import { Container } from "@/components/shared/section";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-bold tracking-[0.14em] text-ocean uppercase">Page not found</p>
      <h1 className="mt-3 text-4xl font-bold">We couldn’t find that page</h1>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">The page may have moved as part of the new, simpler website structure.</p>
      <div className="mt-8 flex justify-center gap-3">
        <ActionLink link={{ label: "Go to the homepage", href: "/" }} />
        <ActionLink link={{ label: "Search the website", href: "/search" }} variant="outline-navy" arrow={false} />
      </div>
    </Container>
  );
}
