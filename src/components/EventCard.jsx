import RegistrationForm from "./RegistrationForm";

function formatEventDate(date) {
  const localDate = new Date(`${date.slice(0, 10)}T12:00:00`);

  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(localDate);
}

function EventCard({
  event,
  registrationOpen,
  onRegister,
  onCloseRegistration,
}) {
  return (
    <article className="event-card" aria-labelledby={`event-${event.id}`}>
      <div className="event-card__topline">
        <span className="category-badge">{event.categorie}</span>
        <time className="event-date" dateTime={event.date}>
          {formatEventDate(event.date)}
        </time>
      </div>
      <h3 id={`event-${event.id}`}>{event.titre}</h3>
      <p className="event-location">{event.lieu}</p>
      <p className="event-description">{event.description}</p>

      {registrationOpen ? (
        <RegistrationForm
          event={event}
          onClose={onCloseRegistration}
        />
      ) : (
        <button className="primary-button" onClick={onRegister} type="button">
          S’inscrire
        </button>
      )}
    </article>
  );
}

export default EventCard;
