import { ContentRoute, contentMetadata } from "@/components/content/content-route";

const PATH = "/organisation";

export const metadata = contentMetadata(PATH);

export default function Page() {
  return <ContentRoute path={PATH} />;
}
