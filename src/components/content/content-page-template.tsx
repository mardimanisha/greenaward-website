import { BlockRenderer, blockNavLabel } from "@/components/content/block-renderer";
import { PageToc } from "@/components/content/page-toc";
import { PageHero } from "@/components/shared/page-hero";
import { Container } from "@/components/shared/section";
import { getTranslator } from "@/i18n/server";
import { cn } from "@/lib/utils";
import type { Block, ImageRef, Link } from "@/types/content";

interface ContentPageTemplateProps {
  eyebrow: string;
  title: string;
  summary: string;
  heroImage?: ImageRef;
  breadcrumbs: Link[];
  blocks: Block[];
  /** Rendered between the hero and the blocks, e.g. the programme switcher */
  before?: React.ReactNode;
}

/**
 * Template for every inner page: navy hero, an "on this page" side navigation built from the
 * blocks that have anchors, then the blocks themselves.
 */
export async function ContentPageTemplate({ eyebrow, title, summary, heroImage, breadcrumbs, blocks, before }: ContentPageTemplateProps) {
  const t = await getTranslator();
  const toc = blocks.flatMap((block) => {
    const label = blockNavLabel(block);
    return label && block.id ? [{ id: block.id, label }] : [];
  });
  const showToc = toc.length >= 3;

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} summary={summary} image={heroImage} breadcrumbs={breadcrumbs} />
      {before && <Container className="pt-10">{before}</Container>}
      <Container className={cn("py-12 md:py-16", showToc && "lg:grid lg:grid-cols-[220px_1fr] lg:gap-14")}>
        {showToc && <PageToc label={t("On this page")} items={toc} />}
        <div className="min-w-0 space-y-14 md:space-y-16">
          {blocks.map((block, index) => (
            <section key={block.id ?? `${block.type}-${index}`} id={block.id} className="scroll-mt-8">
              <BlockRenderer block={block} />
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
