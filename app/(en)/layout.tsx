import { Shell, metadataFor } from "../../components/shell";
import { en } from "../../content/copy";

export { viewport } from "../../components/shell";
export const metadata = metadataFor(en);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell copy={en}>{children}</Shell>;
}
