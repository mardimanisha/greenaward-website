import { ActionLink } from "@/components/shared/action-link";
import { Container } from "@/components/shared/section";
import { getTranslator } from "@/i18n/server";

export default async function NotFound() {
  const t = await getTranslator();
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-bold tracking-[0.14em] text-ocean uppercase">{t("Page not found")}</p>
      <h1 className="mt-3 text-4xl font-bold">{t("We couldn’t find that page")}</h1>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">{t("The page may have moved as part of the new, simpler website structure.")}</p>
      <div className="mt-8 flex justify-center gap-3">
        <ActionLink link={{ label: t("Go to the homepage"), href: "/" }} />
        <ActionLink link={{ label: t("Search the website"), href: "/search" }} variant="outline-navy" arrow={false} />
      </div>
    </Container>
  );
}
