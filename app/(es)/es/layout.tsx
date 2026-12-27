import { Shell, metadataFor } from "../../../components/shell";
import { es } from "../../../content/copy";

export { viewport } from "../../../components/shell";
export const metadata = metadataFor(es);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell copy={es}>{children}</Shell>;
}
