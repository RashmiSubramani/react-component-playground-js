import "./styles.css";

export default function SemanticLayout() {
  return (
    <div className="sl-container">
      {/* Header with Nav */}
      <header className="sl-header">
        <h1 className="sl-logo">MySite</h1>
        <nav className="sl-nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Sidebar */}
      <aside className="sl-sidebar">
        <h3>Navigation</h3>
        <ul className="sl-sidebar-links">
          <li><a href="#latest">Latest Posts</a></li>
          <li><a href="#popular">Popular</a></li>
          <li><a href="#categories">Categories</a></li>
          <li><a href="#archive">Archive</a></li>
        </ul>

        <h3>Tags</h3>
        <div className="sl-tags">
          <span className="sl-tag">React</span>
          <span className="sl-tag">CSS Grid</span>
          <span className="sl-tag">HTML5</span>
          <span className="sl-tag">Semantic</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="sl-main">
        <h2>Welcome to the Blog</h2>
        <p>
          This layout demonstrates HTML5 semantic elements combined with CSS
          Grid. The structure uses <code>&lt;header&gt;</code>,{" "}
          <code>&lt;nav&gt;</code>, <code>&lt;aside&gt;</code>,{" "}
          <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>,{" "}
          <code>&lt;article&gt;</code>, and <code>&lt;footer&gt;</code> for
          meaningful, accessible markup.
        </p>
        <p>
          Resize the browser to see how the layout adapts across desktop,
          tablet, and mobile breakpoints.
        </p>
      </main>

      {/* Section with 2 Articles */}
      <section className="sl-articles">
        <h3 className="sl-articles-title">Latest Articles</h3>

        <article className="sl-article">
          <h4>Understanding CSS Grid</h4>
          <time dateTime="2026-02-20">Feb 20, 2026</time>
          <p>
            CSS Grid is a powerful two-dimensional layout system. It lets you
            define rows and columns, place items precisely, and create
            responsive layouts with minimal media queries.
          </p>
        </article>

        <article className="sl-article">
          <h4>Semantic HTML Matters</h4>
          <time dateTime="2026-02-18">Feb 18, 2026</time>
          <p>
            Using semantic elements like <code>&lt;article&gt;</code>,{" "}
            <code>&lt;section&gt;</code>, and <code>&lt;aside&gt;</code>{" "}
            improves accessibility, SEO, and code readability compared to
            generic <code>&lt;div&gt;</code> elements.
          </p>
        </article>
      </section>

      {/* Footer */}
      <footer className="sl-footer">
        <p>&copy; 2026 MySite. Built with semantic HTML &amp; CSS Grid.</p>
      </footer>
    </div>
  );
}
