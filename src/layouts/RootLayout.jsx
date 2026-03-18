import { useState, useMemo } from "react";
import { Outlet, NavLink, Link } from "react-router-dom";
import { componentRegistry } from "../routes/componentRegistry";

const DIFFICULTIES = ["easy", "medium", "hard", "advanced", "games"];

const LABELS = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  advanced: "Advanced",
  games: "Games",
};

export default function RootLayout() {
  const [search, setSearch] = useState("");
  const [filterDifficulty, setFilterDifficulty] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");

  const filtered = useMemo(() => {
    let items = [...componentRegistry];

    if (filterDifficulty !== "all") {
      items = items.filter((c) => c.difficulty === filterDifficulty);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.concepts.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sortOrder === "az") {
      items.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOrder === "za") {
      items.sort((a, b) => b.name.localeCompare(a.name));
    }

    const grouped = {};
    DIFFICULTIES.forEach((d) => (grouped[d] = []));
    items.forEach((c) => {
      if (!grouped[c.difficulty]) grouped[c.difficulty] = [];
      grouped[c.difficulty].push(c);
    });
    return grouped;
  }, [search, filterDifficulty, sortOrder]);

  const totalCount = Object.values(filtered).reduce(
    (s, arr) => s + arr.length,
    0
  );

  return (
    <div className="app-layout">
      <aside className="sidebar">
        {/* ─── FIXED HEADER ─────────────────────── */}
        <div className="sidebar-header">
          <h1>
            <Link to="/">Building Components (JS)</Link>
          </h1>

          <div className="sidebar-toolbar">
            <input
              type="text"
              className="sidebar-search"
              placeholder="Search components..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="sidebar-controls">
              <select
                className="sidebar-filter"
                value={filterDifficulty}
                onChange={(e) => setFilterDifficulty(e.target.value)}
              >
                <option value="all">All</option>
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {LABELS[d]}
                  </option>
                ))}
              </select>

              <select
                className="sidebar-sort"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="default">Default</option>
                <option value="az">A → Z</option>
                <option value="za">Z → A</option>
              </select>
            </div>

            <div className="sidebar-count">{totalCount} components</div>
          </div>
        </div>

        {/* ─── SCROLLABLE NAV ──────────────────── */}
        <nav className="sidebar-nav">
          {DIFFICULTIES.map((difficulty) => {
            const components = filtered[difficulty];
            if (!components || components.length === 0) return null;

            return (
              <div key={difficulty}>
                <h3>
                  {LABELS[difficulty]} ({components.length})
                </h3>
                {components.map((entry) => (
                  <NavLink
                    key={entry.path}
                    to={`/${entry.difficulty}/${entry.path}`}
                    end
                  >
                    {entry.name}
                  </NavLink>
                ))}
              </div>
            );
          })}

          {totalCount === 0 && (
            <p className="sidebar-empty">No components found.</p>
          )}
        </nav>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
