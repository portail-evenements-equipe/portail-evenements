const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegistration(input, events) {
  const errors = {};

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {
      valid: false,
      errors: { body: "Le corps de la requête doit être un objet JSON." },
    };
  }

  const eventId =
    typeof input.eventId === "string" ? input.eventId.trim() : "";
  const nom = typeof input.nom === "string" ? input.nom.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";

  if (!eventId || !events.some((event) => event.id === eventId)) {
    errors.eventId = "Veuillez sélectionner un événement valide.";
  }

  if (nom.length < 2 || nom.length > 100) {
    errors.nom = "Le nom doit contenir entre 2 et 100 caractères.";
  }

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = "Veuillez saisir une adresse e-mail valide.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
