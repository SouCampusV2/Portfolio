import { Portfolio, portfolioMetadata } from "@/components/Portfolio";
import { variants } from "@/content/variants";

// Re-render at most once a day so the GitHub heatmap stays fresh.
export const revalidate = 86400;

export const metadata = portfolioMetadata(variants.engineering);

export default function EngineeringHome() {
  return <Portfolio variant={variants.engineering} />;
}
