import { LinkMenu } from "@/components/layout/link-menu";
import { LogoTile } from "@/components/layout/logo";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { StickyHeader } from "@/components/layout/sticky-header";
import { TopBar } from "@/components/layout/top-bar";
import { Container } from "@/components/shared/section";
import { getTranslator } from "@/i18n/server";
import { getNavigation } from "@/lib/content";

/**
 * Header from the final design: the top bar scrolls away, then Option 2's white menu bar
 * (72px, sticky) with the logo tile hanging below it.
 */
export async function SiteHeader() {
  const [{ mainNav, simpleNav, applyLinks, loginLinks }, t] = await Promise.all([getNavigation(), getTranslator()]);
  return (
    <>
      <TopBar loginLinks={loginLinks} />
      <StickyHeader>
        <Container className="relative flex h-[72px] items-center gap-6">
          <LogoTile />
          <div className="ml-auto hidden items-center gap-4 xl:flex">
            <MainNav sections={mainNav} links={simpleNav} />
            <LinkMenu label={t("Apply")} links={applyLinks} size="xl" className="h-11" />
          </div>
          <MobileNav sections={mainNav} links={simpleNav} applyLinks={applyLinks} loginLinks={loginLinks} />
        </Container>
      </StickyHeader>
    </>
  );
}
