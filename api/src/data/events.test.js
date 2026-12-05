import { describe, expect, test } from "vitest";
import { events, filterEvents } from "./events.js";

describe("filterEvents", () => {
  test("retourne tous les événements sans filtre", () => {
    expect(filterEvents(events)).toEqual(events);
  });

  test("recherche dans les titres et les lieux", () => {
    expect(filterEvents(events, { q: "technopark" }).map((event) => event.id)).toEqual([
      "hackathon-numerique",
    ]);
  });

  test("combine recherche et catégorie sans tenir compte de la casse", () => {
    expect(
      filterEvents(events, { q: "Agadir", categorie: "culture" }).map(
        (event) => event.id,
      ),
    ).toEqual(["atelier-photographie"]);
  });
});
