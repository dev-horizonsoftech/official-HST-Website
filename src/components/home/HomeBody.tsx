import { HomeClose } from "./HomeClose";
import { HomeDoors } from "./HomeDoors";
import { HomeFaq } from "./HomeFaq";
import { HomeModels } from "./HomeModels";
import { HomeProcess } from "./HomeProcess";
import { HomeFeaturedRole, HomeResources, HomeSkillPanel, HomeTestimonials } from "./HomeProof";
import { HomeSeekers } from "./HomeSeekers";

/**
 * Home, everything below the pinned statement, in reference A's order
 * (docs/design/v2/kora-replica.md sections 4 and 4a). The four proof sections
 * belong to the Home proof engineer (HomeProof.tsx).
 */
export function HomeBody() {
  return (
    <>
      <HomeDoors />
      <HomeModels />
      <HomeProcess />
      <HomeSeekers />
      <HomeTestimonials />
      <HomeFeaturedRole />
      <HomeSkillPanel />
      <HomeFaq />
      <HomeResources />
      <HomeClose />
    </>
  );
}
