import { Portfolio } from "@/components/Portfolio";
import { variants } from "@/content/variants";

// Re-render at most once a day so the GitHub heatmap stays fresh.
export const revalidate = 86400;

export default function Home() {
  return <Portfolio variant={variants.main} />;
}
