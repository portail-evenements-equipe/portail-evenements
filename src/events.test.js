import { test, expect } from "vitest";
import { events } from "./events";

test("chaque événement a un titre, un lieu et une date valide", () => {
  for (const e of events) {
    expect(e.titre).toBeTruthy();
    expect(e.lieu).toBeTruthy();
    expect(Number.isNaN(Date.parse(e.date))).toBe(false);
  }
});