import { LinkMenu } from "@/components/layout/link-menu";
import { HeaderLogo } from "@/components/layout/logo";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { StickyHeader } from "@/components/layout/sticky-header";
import { TopBar } from "@/components/layout/top-bar";
import { Container } from "@/components/shared/section";
import { getTranslator } from "@/i18n/server";
import { getNavigation } from "@/lib/content";

/**
 * Header: the top bar scrolls away, then a white menu bar with Option 1's large logo.
 * The bar is 100px high; once the page scrolls, 28px slide out of view (see StickyHeader) and
 * the padding here keeps the content centred in the 72px that remain.
 */
export async function SiteHeader() {
  const [{ mainNav, simpleNav, applyLinks, loginLinks }, t] = await Promise.all([getNavigation(), getTranslator()]);
  return (
    <>
      <TopBar loginLinks={loginLinks} />
      <StickyHeader>
        <Container className="relative flex h-[72px] items-center gap-6 transition-[padding] duration-300 lg:h-[100px] lg:group-data-[scrolled=true]/header:pt-[28px]">
          <HeaderLogo />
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
