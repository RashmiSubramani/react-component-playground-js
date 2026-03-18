import { Suspense } from "react";
import { useParams, Navigate } from "react-router-dom";
import { componentRegistry } from "../routes/componentRegistry";

export default function ComponentPage() {
  const { difficulty, component } = useParams();

  const entry = componentRegistry.find(
    (c) => c.difficulty === difficulty && c.path === component,
  );

  if (!entry) {
    return <Navigate to="/404" replace />;
  }

  const LazyComponent = entry.component;

  return (
    <div>
      <div className="component-header">
        <h2>{entry.name}</h2>
        <div className="component-meta">
          <span className="difficulty-badge">{entry.difficulty}</span>
          {entry.concepts.map((c) => (
            <span key={c} className="concept-tag">
              {c}
            </span>
          ))}
        </div>
      </div>

      <div className="component-render">
        <Suspense fallback={<p>Loading component...</p>}>
          <LazyComponent />
        </Suspense>
      </div>
    </div>
  );
}
