import { beforeEach, describe, expect, test, vi } from "vitest";
import { events } from "./data/events.js";

const { registeredFunctions, saveRegistration } = vi.hoisted(() => ({
  registeredFunctions: {},
  saveRegistration: vi.fn(),
}));

vi.mock("@azure/functions", () => ({
  app: {
    http: (name, options) => {
      registeredFunctions[name] = options;
    },
  },
}));

vi.mock("./lib/db.js", () => ({ saveRegistration }));

import "./functions/post-registration.js";

const handler = registeredFunctions.postRegistration.handler;

describe("postRegistration", () => {
  beforeEach(() => {
    saveRegistration.mockReset();
  });

  test("saves a valid registration before returning confirmation", async () => {
    saveRegistration.mockResolvedValue({ id: 1 });
    const context = { error: vi.fn() };
    const response = await handler(
      {
        json: async () => ({
          eventId: events[0].id,
          nom: " Camille Martin ",
          email: " camille@example.fr ",
        }),
      },
      context,
    );

    expect(saveRegistration).toHaveBeenCalledWith({
      eventId: events[0].id,
      nom: "Camille Martin",
      email: "camille@example.fr",
    });
    expect(response.status).toBe(201);
    expect(response.jsonBody.confirmation).toContain("Camille Martin");
  });

  test("does not save invalid registrations", async () => {
    const response = await handler(
      {
        json: async () => ({
          eventId: "unknown-event",
          nom: "Camille Martin",
          email: "camille@example.fr",
        }),
      },
      { error: vi.fn() },
    );

    expect(response.status).toBe(400);
    expect(saveRegistration).not.toHaveBeenCalled();
  });

  test("returns an error and logs when saving fails", async () => {
    saveRegistration.mockRejectedValue(new Error("Database unavailable"));
    const context = { error: vi.fn() };
    const response = await handler(
      {
        json: async () => ({
          eventId: events[0].id,
          nom: "Camille Martin",
          email: "camille@example.fr",
        }),
      },
      context,
    );

    expect(response.status).toBe(500);
    expect(response.jsonBody.error).toContain("n’a pas pu être enregistrée");
    expect(context.error).toHaveBeenCalled();
  });
});
