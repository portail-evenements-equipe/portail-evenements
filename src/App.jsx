import { useEffect, useState } from "react";
import EventList from "./components/EventList";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [registrationEventId, setRegistrationEventId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    const normalizedQuery = query.trim();

    if (normalizedQuery) params.set("q", normalizedQuery);
    if (category) params.set("categorie", category);

    const search = params.size > 0 ? `?${params.toString()}` : "";
    const timeoutId = window.setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`/api/events${search}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Impossible de charger les événements.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("La réponse du serveur est invalide.");
        }

        setEvents(data);
        if (!normalizedQuery && !category) {
          setCategories(
            [...new Set(data.map((event) => event.categorie))].sort((a, b) =>
              a.localeCompare(b, "fr"),
            ),
          );
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            requestError instanceof TypeError
              ? "Impossible de contacter l’API. Vérifiez qu’elle est démarrée, puis réessayez."
              : requestError instanceof Error
                ? requestError.message
              : "Une erreur inattendue est survenue.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 200);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [category, query, retryCount]);

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <p className="eyebrow">Rencontres, idées et découvertes</p>
          <h1>Portail des événements</h1>
          <p className="site-header__description">
            Retrouvez les prochains rendez-vous et réservez votre place en
            quelques instants.
          </p>
        </div>
      </header>

      <main className="main-content">
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          category={category}
          categories={categories}
          onCategoryChange={setCategory}
        />

        <section className="events-section" aria-labelledby="events-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">À ne pas manquer</p>
              <h2 id="events-heading">Les événements à venir</h2>
            </div>
            {!loading && !error && (
              <p className="event-count">
                {events.length} {events.length === 1 ? "événement" : "événements"}
              </p>
            )}
          </div>

          {loading ? (
            <p className="notice" role="status">
              Chargement des événements…
            </p>
          ) : error ? (
            <div className="notice notice--error" role="alert">
              <p>{error}</p>
              <button
                className="text-button"
                onClick={() => setRetryCount((count) => count + 1)}
                type="button"
              >
                Réessayer
              </button>
            </div>
          ) : (
            <EventList
              events={events}
              registrationEventId={registrationEventId}
              onRegister={(eventId) => setRegistrationEventId(eventId)}
              onCloseRegistration={() => setRegistrationEventId(null)}
            />
          )}
        </section>
      </main>

      <footer className="site-footer">
        <p>Un agenda pour se retrouver, apprendre et partager.</p>
      </footer>
    </div>
  );
}

export default App;
