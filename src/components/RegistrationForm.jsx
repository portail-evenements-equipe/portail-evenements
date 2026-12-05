import { useState } from "react";

function RegistrationForm({ event, onClose }) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");

  async function handleSubmit(submitEvent) {
    submitEvent.preventDefault();
    setMessage("");

    if (nom.trim().length < 2) {
      setStatus("error");
      setMessage("Veuillez saisir un nom d’au moins deux caractères.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setMessage("Veuillez saisir une adresse e-mail valide.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: event.id,
          nom: nom.trim(),
          email: email.trim(),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "L’inscription a échoué.");
      }

      setMessage(result.confirmation || "Votre inscription est confirmée.");
      setStatus("success");
    } catch (requestError) {
      setMessage(
        requestError instanceof TypeError || requestError instanceof SyntaxError
          ? "Impossible de contacter le serveur. Vérifiez votre connexion, puis réessayez."
          : requestError instanceof Error
            ? requestError.message
          : "Une erreur inattendue est survenue.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="registration-result">
        <p role="status">{message}</p>
        <button className="text-button" onClick={onClose} type="button">
          Fermer
        </button>
      </div>
    );
  }

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <h4>Inscription à l’événement</h4>
      <div className="field-group">
        <label htmlFor={`name-${event.id}`}>Nom</label>
        <input
          autoComplete="name"
          id={`name-${event.id}`}
          maxLength={100}
          onChange={(inputEvent) => setNom(inputEvent.target.value)}
          required
          value={nom}
        />
      </div>
      <div className="field-group">
        <label htmlFor={`email-${event.id}`}>Adresse e-mail</label>
        <input
          autoComplete="email"
          id={`email-${event.id}`}
          onChange={(inputEvent) => setEmail(inputEvent.target.value)}
          required
          type="email"
          value={email}
        />
      </div>
      {message && (
        <p className="form-message form-message--error" role="alert">
          {message}
        </p>
      )}
      <div className="form-actions">
        <button
          className="primary-button"
          disabled={status === "submitting"}
          type="submit"
        >
          {status === "submitting" ? "Inscription…" : "Confirmer l’inscription"}
        </button>
        <button className="text-button" onClick={onClose} type="button">
          Annuler
        </button>
      </div>
    </form>
  );
}

export default RegistrationForm;
