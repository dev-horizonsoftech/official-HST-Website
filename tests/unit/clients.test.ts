import { describe, expect, it } from "vitest";
import { clients, industries, MIN_CLIENTS_ON_WALL, type Client } from "@/content/clients";
import { clientWallEntries, industryEntries } from "@/lib/clients";

const ok = (name: string): Client => ({ name, logo: `/clients/${name}.svg`, confirmed: true });

describe("client wall gate (rule 9)", () => {
  it("shows nothing in production while the seeded clients are unconfirmed", () => {
    expect(clientWallEntries(clients, false)).toEqual([]);
    expect(industryEntries(industries, false)).toEqual([]);
  });

  it("needs at least the minimum of confirmed clients, each with a logo and no confirm note", () => {
    const six = Array.from({ length: MIN_CLIENTS_ON_WALL }, (_, i) => ok(`c${i}`));
    expect(clientWallEntries(six, false)).toHaveLength(MIN_CLIENTS_ON_WALL);
    expect(clientWallEntries(six.slice(1), false)).toEqual([]);
    expect(clientWallEntries([...six.slice(1), { ...ok("x"), logo: "" }], false)).toEqual([]);
    expect(clientWallEntries([...six.slice(1), { ...ok("x"), confirm: "pending" }], false)).toEqual([]);
    expect(clientWallEntries([...six.slice(1), { ...ok("x"), confirmed: false }], false)).toEqual([]);
  });

  it("review mode (the demo) shows the nine samples untagged, as hot-linked marks while reference images are on", () => {
    const entries = clientWallEntries(clients, true, true);
    expect(entries).toHaveLength(9);
    expect(entries.every((entry) => !entry.unconfirmed)).toBe(true);
    expect(entries.filter((entry) => entry.logo?.startsWith("https://")).length).toBe(8);
    expect(entries.find((entry) => entry.name === "USAA")?.logo).toBeUndefined();
  });

  it("with reference images off the samples fall back to wordmarks", () => {
    expect(clientWallEntries(clients, true, false).every((entry) => entry.logo === undefined)).toBe(true);
  });

  it("a non-sample unconfirmed client is tagged in review mode", () => {
    const [entry] = clientWallEntries([{ name: "X", logo: "", confirmed: false, confirm: "pending" }], true, true);
    expect(entry?.unconfirmed).toBe(true);
  });

  it("industries are samples in review mode and absent in production", () => {
    expect(industryEntries(industries, true).every((industry) => !industry.unconfirmed)).toBe(true);
    expect(industryEntries(industries, false)).toEqual([]);
  });

  it("no seeded client points at a logo file yet (none downloaded)", () => {
    expect(clients.every((client) => client.logo === "" && !client.confirmed && client.confirm && client.sample)).toBe(true);
  });
});
