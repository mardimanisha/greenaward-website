import data from "@/content/boards.json" with { type: "json" };

export interface BoardMember {
  /** With the function in the board, e.g. "(Chairman)" */
  name: string;
  /** Organisation the member comes from; empty if Green Award gives none */
  role: string;
  photo?: string;
  /** Biography as HTML */
  about?: string;
}

export interface Board {
  id: string;
  title: string;
  intro: string;
  members: BoardMember[];
}

/**
 * The governing boards, literally as published on greenaward.org, which has them in English only. The HTML
 * holds only the tags allowed by the import script. Refresh with `npm run boards:update`; do not edit the JSON.
 */
export const boards: Board[] = data;
