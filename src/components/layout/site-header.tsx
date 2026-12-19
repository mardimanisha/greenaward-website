import { LinkMenu } from "@/components/layout/link-menu";
import { LogoTile } from "@/components/layout/logo";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { TopBar } from "@/components/layout/top-bar";
import { Container } from "@/components/shared/section";
import { applyLinks, loginLinks, mainNav, simpleNav } from "@/content/navigation";

/**
 * Header from the final design: Option 2's clean white bar with Option 1's prominent logo tile.
 */
export function SiteHeader() {
  return (
    <header className="relative z-40">
      <TopBar />
      <div className="border-b border-border bg-white">
        <Container className="relative flex h-[68px] items-center gap-6 lg:h-[84px]">
          <LogoTile />
          <div className="ml-auto hidden items-center gap-4 lg:flex">
            <MainNav sections={mainNav} links={simpleNav} />
            <LinkMenu label="Apply" links={applyLinks} size="xl" className="h-11" />
          </div>
          <MobileNav sections={mainNav} links={simpleNav} applyLinks={applyLinks} loginLinks={loginLinks} />
        </Container>
      </div>
    </header>
  );
}
