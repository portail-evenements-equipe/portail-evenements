import { app } from "@azure/functions";
import { events } from "../data/events.js";

app.http("getEvent", {
  methods: ["GET"],
  authLevel: "anonymous",
  route: "events/{id}",
  handler: async (request) => {
    const event = events.find((item) => item.id === request.params.id);

    if (!event) {
      return {
        status: 404,
        jsonBody: { error: "Cet événement est introuvable." },
      };
    }

    return { status: 200, jsonBody: event };
  },
});
