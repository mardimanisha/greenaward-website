"use client";

import { ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { Dialog, Tabs } from "radix-ui";

import { IconBadge } from "@/components/shared/icon-badge";
import { Button } from "@/components/ui/button";
import type { Board, BoardMember } from "@/content/boards";
import { useI18n } from "@/i18n/client";
import type { IconName } from "@/lib/icons";

const icons: Record<string, IconName> = { "green-award-board": "building", "board-of-experts": "users", "board-of-appeal": "scale" };

/** One card per governing board; the chosen card shows the board's introduction and members below. */
export function BoardsTabs({ boards }: { boards: Board[] }) {
  const { t } = useI18n();
  if (!boards.length) return null;
  return (
    <Tabs.Root defaultValue={boards[0].id}>
      <Tabs.List aria-label={t("Governing boards")} className="grid gap-3 md:grid-cols-3 md:gap-5">
        {boards.map((board) => (
          <Tabs.Trigger
            key={board.id}
            value={board.id}
            className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-border bg-white p-4 text-left transition-[border-color,box-shadow,background-color] outline-none hover:border-ocean hover:shadow-soft focus-visible:ring-3 focus-visible:ring-ocean/40 data-[state=active]:border-navy data-[state=active]:bg-navy md:p-6"
          >
            <IconBadge name={icons[board.id] ?? "users"} />
            <span className="min-w-0">
              <span lang="en" className="block text-[17px] font-bold text-navy group-data-[state=active]:text-white">
                {board.title}
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground group-data-[state=active]:text-sky/85">
                {t("See the members’ list")}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-data-[state=active]:rotate-90" aria-hidden="true" />
              </span>
            </span>
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {boards.map((board) => (
        // All boards stay in the page, so search engines and the browser's own search find every member.
        <Tabs.Content key={board.id} value={board.id} forceMount lang="en" className="mt-10 rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ocean/40 data-[state=inactive]:hidden">
          <h2 className="text-2xl font-bold md:text-[1.75rem]">{board.title}</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{board.intro}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {board.members.map((member) => (
              <li key={member.name}>
                <MemberCard member={member} />
              </li>
            ))}
          </ul>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}

const card = "flex h-full w-full items-center gap-4 rounded-2xl border border-border bg-white p-5 text-left";

/** A member with a biography opens it in a window; the others are plain cards. */
function MemberCard({ member }: { member: BoardMember }) {
  const { t } = useI18n();
  const summary = (
    <>
      <Photo member={member} />
      <span className="min-w-0">
        <span className="block font-bold text-navy">{member.name}</span>
        {member.role && <span className="block text-sm text-muted-foreground">{member.role}</span>}
        {member.about && (
          <span className="mt-1.5 inline-flex items-center gap-1 text-sm font-semibold text-ocean">
            About
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        )}
      </span>
    </>
  );
  if (!member.about) return <div className={card}>{summary}</div>;
  return (
    <Dialog.Root>
      <Dialog.Trigger className={`${card} group cursor-pointer transition-[border-color,box-shadow] outline-none hover:border-ocean hover:shadow-soft focus-visible:ring-3 focus-visible:ring-ocean/40`}>
        {summary}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-navy/50 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <Dialog.Content
          lang="en"
          aria-describedby={undefined}
          className="fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[min(760px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-white shadow-lift outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0"
        >
          <div className="flex items-center gap-4 border-b border-border p-5 md:px-7">
            <Photo member={member} />
            <div className="min-w-0 flex-1">
              <Dialog.Title className="text-xl font-bold">{member.name}</Dialog.Title>
              {member.role && <p className="text-sm text-muted-foreground">{member.role}</p>}
            </div>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon-lg" className="self-start" aria-label={t("Close")}>
                <X className="size-5" aria-hidden="true" />
              </Button>
            </Dialog.Close>
          </div>
          {/* Safe: the import script only lets plain text markup through. */}
          <div tabIndex={0} className="article-text overflow-y-auto p-5 text-base outline-none md:p-7" dangerouslySetInnerHTML={{ __html: member.about }} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Photo({ member }: { member: BoardMember }) {
  if (member.photo) return <Image src={member.photo} alt="" width={160} height={160} className="size-20 shrink-0 rounded-full object-cover" />;
  const initials = member.name.match(/^\p{L}|\p{Lu}(?=\p{Ll}+(?:\s+LL\.M\.)?$)/gu)?.join("") ?? "";
  return (
    <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-sky text-xl font-bold text-navy" aria-hidden="true">
      {initials}
    </span>
  );
}
