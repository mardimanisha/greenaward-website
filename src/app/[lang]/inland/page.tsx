import { ContentRoute, contentMetadata } from "@/components/content/content-route";

const PATH = "/inland";

export function generateMetadata() {
  return contentMetadata(PATH);
}

export default function Page() {
  return <ContentRoute path={PATH} />;
}
