import { describe, expect, test } from "vitest";
import { events } from "./data/events.js";
import { validateRegistration } from "./validation.js";

describe("validateRegistration", () => {
  test("accepte une inscription complète et valide", () => {
    expect(
      validateRegistration(
        {
          eventId: events[0].id,
          nom: "Camille Martin",
          email: "camille@example.fr",
        },
        events,
      ),
    ).toEqual({ valid: true, errors: {} });
  });

  test("refuse un événement inconnu, un nom trop court et un e-mail invalide", () => {
    const result = validateRegistration(
      { eventId: "inconnu", nom: "A", email: "adresse-invalide" },
      events,
    );

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual({
      eventId: "Veuillez sélectionner un événement valide.",
      nom: "Le nom doit contenir entre 2 et 100 caractères.",
      email: "Veuillez saisir une adresse e-mail valide.",
    });
  });

  test("refuse un corps qui n’est pas un objet", () => {
    expect(validateRegistration(null, events)).toEqual({
      valid: false,
      errors: { body: "Le corps de la requête doit être un objet JSON." },
    });
  });
});
