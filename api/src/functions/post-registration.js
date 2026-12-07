import { app } from "@azure/functions";
import { events } from "../data/events.js";
import { saveRegistration } from "../lib/db.js";
import { validateRegistration } from "../validation.js";

app.http("postRegistration", {
  methods: ["POST"],
  authLevel: "anonymous",
  route: "registrations",
  handler: async (request, context) => {
    let input;

    try {
      input = await request.json();
    } catch {
      return {
        status: 400,
        jsonBody: { error: "Le corps de la requête doit être un JSON valide." },
      };
    }

    const validation = validateRegistration(input, events);

    if (!validation.valid) {
      return {
        status: 400,
        jsonBody: {
          error: "Veuillez vérifier les informations saisies.",
          errors: validation.errors,
        },
      };
    }

    const registration = {
      eventId: input.eventId.trim(),
      nom: input.nom.trim(),
      email: input.email.trim(),
    };
    const event = events.find((item) => item.id === registration.eventId);

    try {
      await saveRegistration(registration);
    } catch (error) {
      context.error("Failed to save event registration.", error);
      return {
        status: 500,
        jsonBody: {
          error: "L’inscription n’a pas pu être enregistrée. Veuillez réessayer.",
        },
      };
    }

    return {
      status: 201,
      jsonBody: {
        confirmation: `Merci ${registration.nom}, votre inscription à « ${event.titre} » est confirmée.`,
      },
    };
  },
});
