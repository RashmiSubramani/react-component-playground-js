import { Link } from "react-router-dom";
import { componentRegistry } from "../routes/componentRegistry";

export default function HomePage() {
  return (
    <div className="home">
      <h2>Building Components (JS)</h2>
      <p>Choose a component from the sidebar or below.</p>

      <div className="home-grid">
        {componentRegistry.map((c) => (
          <div key={c.path} className="home-card">
            <h4>{c.name}</h4>
            <p className="concepts">{c.concepts.join(", ")}</p>
            <Link to={`/${c.difficulty}/${c.path}`}>Open →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
