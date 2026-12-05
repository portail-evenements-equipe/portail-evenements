import EventCard from "./EventCard";

function EventList({
  events,
  registrationEventId,
  onRegister,
  onCloseRegistration,
}) {
  if (events.length === 0) {
    return (
      <p className="notice" role="status">
        Aucun événement ne correspond à votre recherche.
      </p>
    );
  }

  return (
    <ul className="event-grid">
      {events.map((event) => (
        <li key={event.id}>
          <EventCard
            event={event}
            onCloseRegistration={onCloseRegistration}
            onRegister={() => onRegister(event.id)}
            registrationOpen={registrationEventId === event.id}
          />
        </li>
      ))}
    </ul>
  );
}

export default EventList;
