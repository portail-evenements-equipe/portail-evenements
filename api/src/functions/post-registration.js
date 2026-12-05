import { app } from "@azure/functions";
import { events } from "../data/events.js";
import { validateRegistration } from "../validation.js";

app.http("postRegistration", {
  methods: ["POST"],
  authLevel: "anonymous",
  route: "registrations",
  handler: async (request) => {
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

    const event = events.find((item) => item.id === input.eventId.trim());

    return {
      status: 201,
      jsonBody: {
        confirmation: `Merci ${input.nom.trim()}, votre inscription à « ${event.titre} » est confirmée.`,
      },
    };
  },
});
