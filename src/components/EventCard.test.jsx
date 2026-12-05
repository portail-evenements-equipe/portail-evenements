import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import EventCard from "./EventCard";

test("affiche les informations d’un événement et son action d’inscription", () => {
  const markup = renderToStaticMarkup(
    <EventCard
      event={{
        id: "atelier-design-thinking",
        titre: "Atelier de design thinking",
        date: "2027-01-15",
        lieu: "Maison des associations, Agadir",
        categorie: "Atelier",
        description: "Une séance créative pour imaginer des solutions.",
      }}
      onCloseRegistration={() => {}}
      onRegister={() => {}}
      registrationOpen={false}
    />,
  );

  expect(markup).toContain("Atelier de design thinking");
  expect(markup).toContain("15 janvier 2027");
  expect(markup).toContain("Maison des associations, Agadir");
  expect(markup).toContain("S’inscrire");
});
