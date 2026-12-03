import { events } from "./events";

function App() {
  return (
    <main>
      <h1>Portail des événements</h1>
      <ul>
        {events.map((e) => (
          <li key={e.id}>
            <h2>{e.titre}</h2>
            <p>{e.date} · {e.lieu}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;