import { ContentRoute, contentMetadata } from "@/components/content/content-route";

const PATH = "/organisation";

export function generateMetadata() {
  return contentMetadata(PATH);
}

export default function Page() {
  return <ContentRoute path={PATH} />;
}
