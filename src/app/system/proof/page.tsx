import { buildMetadata } from "@/lib/metadata";
import { HomeFeaturedRole, HomeResources, HomeSkillPanel, HomeTestimonials } from "@/components/home/HomeProof";

export const metadata = buildMetadata(
  { title: "Home proof sections preview", description: "Hidden preview of four Home sections.", path: "/system/proof" },
  { noIndex: true },
);

/** The four Home proof sections in page order, for side-by-side checks. */
export default function SystemProofPage() {
  return (
    <div>
      <h1 className="sr-only">Home proof sections preview</h1>
      <HomeTestimonials />
      <HomeFeaturedRole />
      <HomeSkillPanel />
      <HomeResources />
    </div>
  );
}
