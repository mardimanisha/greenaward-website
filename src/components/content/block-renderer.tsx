import { NetworkMap } from "@/components/map/network-map";
import { NewsCard } from "@/components/news/news-card";
import {
  BlockHeading,
  ChipsBlock,
  CtaBlock,
  FaqBlock,
  FeaturesBlock,
  HtmlBlock,
  LevelsBlock,
  PeopleBlock,
  ProgrammeCardsBlock,
  RichTextBlock,
  StatsBlock,
  StepsBlock,
  TimelineBlock,
} from "@/components/content/blocks";
import { BenefitsBlock } from "@/components/content/benefits";
import { BoardsTabs } from "@/components/content/boards-tabs";
import { InlandDocuments, SeagoingDocuments, SingleDownload } from "@/components/content/downloads";
import { getArticles, getBoards, getProgrammes } from "@/lib/content";
import type { Block } from "@/types/content";

/**
 * Maps a content block to its component and supplies any data it needs from the data layer.
 * Adding a block type means: extend the `Block` union, add a component, add a case here.
 */
export async function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case "rich-text":
      return <RichTextBlock block={block} />;
    case "html":
      return <HtmlBlock block={block} />;
    case "organisation-text":
      // Replaced by html blocks in lib/content.ts
      return null;
    case "features":
      return <FeaturesBlock block={block} />;
    case "chips":
      return <ChipsBlock block={block} />;
    case "steps":
      return <StepsBlock block={block} />;
    case "levels":
      return <LevelsBlock block={block} />;
    case "stats":
      return <StatsBlock block={block} />;
    case "timeline":
      return <TimelineBlock block={block} />;
    case "faq":
      return <FaqBlock block={block} />;
    case "boards":
      return <BoardsTabs boards={getBoards()} />;
    case "people":
      return <PeopleBlock block={block} />;
    case "cta":
      return <CtaBlock block={block} />;
    case "programme-cards":
      return <ProgrammeCardsBlock block={block} programmes={await getProgrammes()} />;
    case "documents":
      return (
        <div>
          <BlockHeading heading={block.heading} intro={block.intro} />
          {block.sector === "seagoing" ? <SeagoingDocuments /> : <InlandDocuments programme={block.programme} />}
        </div>
      );
    case "download":
      return (
        <div>
          <BlockHeading heading={block.heading} />
          <SingleDownload source={block.source} />
        </div>
      );
    case "benefits":
      return <BenefitsBlock heading={block.heading} source={block.source} />;
    case "news-feed": {
      const articles = (await getArticles({ sector: block.sector, type: block.newsType })).slice(0, block.limit ?? 3);
      if (articles.length === 0) return null;
      return (
        <div>
          <BlockHeading heading={block.heading} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <NewsCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      );
    }
    case "provider-map":
      return (
        <div>
          <BlockHeading heading={block.heading} intro={block.intro} />
          <NetworkMap sector={block.sector} className="border border-border shadow-none" />
        </div>
      );
    default: {
      const unreachable: never = block;
      return unreachable;
    }
  }
}

/** Heading used for a block in the page's side navigation, if it has an anchor. */
export function blockNavLabel(block: Block): string | undefined {
  if (!block.id) return undefined;
  return "heading" in block ? block.heading : "title" in block ? block.title : undefined;
}
