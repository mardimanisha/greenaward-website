import { ContentRoute, contentMetadata } from "@/components/content/content-route";

const PATH = "/seagoing";

export const metadata = contentMetadata(PATH);

export default function Page() {
  return <ContentRoute path={PATH} />;
}
