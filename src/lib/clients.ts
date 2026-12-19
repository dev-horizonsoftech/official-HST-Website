import {
  clients as allClients,
  industries as allIndustries,
  MIN_CLIENTS_ON_WALL,
  REFERENCE_LOGO_BASE,
  type Client,
  type Industry,
} from "@/content/clients";
import { useReferenceImages } from "@/content/media";
import { isReviewMode, isShown } from "@/lib/content";

export type WallEntry = {
  name: string;
  /** Mark to show; absent means the name renders as a text wordmark. */
  logo?: string;
  /** Review mode only: shown because review mode is on, not because it is confirmed or a sample. */
  unconfirmed: boolean;
};

/** Confirmed by the sponsor, its note deleted, and an official mark supplied. */
function onWall(client: Client): boolean {
  return client.confirmed && isShown(client) && client.logo.length > 0;
}

/** A sample's demo mark, only while reference images are on. */
function sampleMark(client: Client, useReference: boolean): string | undefined {
  return useReference && client.sampleLogo ? REFERENCE_LOGO_BASE + client.sampleLogo : undefined;
}

/**
 * The client wall's entries through the strict gate. Production: confirmed clients with a logo,
 * and none at all below `MIN_CLIENTS_ON_WALL`. Review mode: every client; samples as their demo
 * mark (a wordmark when there is none or reference images are off) with no tag, other
 * unconfirmed clients as tagged wordmarks.
 */
export function clientWallEntries(
  list: readonly Client[] = allClients,
  review: boolean = isReviewMode(),
  useReference: boolean = useReferenceImages,
): WallEntry[] {
  if (review) {
    return list.map((client) => ({
      name: client.name,
      logo: onWall(client) ? client.logo : client.sample ? sampleMark(client, useReference) : undefined,
      unconfirmed: !onWall(client) && !client.sample,
    }));
  }
  const confirmed = list.filter(onWall);
  if (confirmed.length < MIN_CLIENTS_ON_WALL) return [];
  return confirmed.map((client) => ({ name: client.name, logo: client.logo, unconfirmed: false }));
}

/** Industries through the strict gate; review mode shows all, flagging the unconfirmed non-samples. */
export function industryEntries(
  list: readonly Industry[] = allIndustries,
  review: boolean = isReviewMode(),
): { name: string; unconfirmed: boolean }[] {
  if (review) return list.map((industry) => ({ name: industry.name, unconfirmed: !isShown(industry) && !industry.sample }));
  return list.filter((industry) => isShown(industry)).map((industry) => ({ name: industry.name, unconfirmed: false }));
}
