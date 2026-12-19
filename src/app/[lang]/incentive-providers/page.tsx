import { ContentRoute, contentMetadata } from "@/components/content/content-route";

const PATH = "/incentive-providers";

export function generateMetadata() {
  return contentMetadata(PATH);
}

export default function Page() {
  return <ContentRoute path={PATH} />;
}
