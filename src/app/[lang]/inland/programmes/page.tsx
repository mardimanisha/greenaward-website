import { redirect } from "next/navigation";

import { localizePath } from "@/i18n/config";
import { getLocale } from "@/i18n/server";

/** The programmes landing page is the Inland section page. */
export default async function ProgrammesIndex() {
  redirect(localizePath("/inland", await getLocale()));
}
