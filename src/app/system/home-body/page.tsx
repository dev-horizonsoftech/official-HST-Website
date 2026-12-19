import { buildMetadata } from "@/lib/metadata";
import { NightHero } from "@/components/home/NightHero";
import { NightBody } from "@/components/home/night/NightBody";

export const metadata = buildMetadata(
  { title: "Home body preview", description: "Hidden preview of the Home body blocks.", path: "/system/home-body" },
  { noIndex: true },
);

/** Home as it will be after HS-060: the night hero and statement, then blocks A to F. */
export default function SystemHomeBodyPage() {
  return (
    <>
      <NightHero />
      <NightBody />
    </>
  );
}
