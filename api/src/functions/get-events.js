import { app } from "@azure/functions";
import { events, filterEvents } from "../data/events.js";

app.http("getEvents", {
  methods: ["GET"],
  authLevel: "anonymous",
  route: "events",
  handler: async (request) => {
    const results = filterEvents(events, {
      q: request.query.get("q") || "",
      categorie: request.query.get("categorie") || "",
    });

    return { status: 200, jsonBody: results };
  },
});
