export default function AboutPage() {
  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">About This App</p>
          <h2>Architecture choices mapped to the finals requirements</h2>
        </div>
        <p className="hero-copy">
          The frontend uses React Router, `TodoContext`, a `useTodos` hook, reusable
          CRUD components, immutable state updates, and shared theme support.
        </p>
      </section>

      <section className="rule-grid">
        <article className="panel rule-card">
          <h3>Bug Fix 1</h3>
          <p>Delete logic filters by `todo.id !== id`, not by the title field.</p>
        </article>
        <article className="panel rule-card">
          <h3>Bug Fix 2</h3>
          <p>Update logic uses `map` to replace the matching todo immutably.</p>
        </article>
        <article className="panel rule-card">
          <h3>Bug Fix 3</h3>
          <p>Each list item uses `todo.id` as the React key instead of the array index.</p>
        </article>
      </section>
    </div>
  );
}
