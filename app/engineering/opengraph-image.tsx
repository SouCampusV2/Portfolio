import { ogCard } from "@/components/OgCard";
import { site } from "@/content/site";
import { variants } from "@/content/variants";

const v = variants.engineering;
export const alt = `${site.name} | ${v.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard(v.role);
}
