import { useState } from "react";
import AddTodoForm from "../components/AddTodoForm";
import EditTodoModal from "../components/EditTodoModal";
import TodoList from "../components/TodoList";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../types/todo";

export default function TodoPage() {
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const { todos, isLoading, error, oldestIncompleteId } = useTodos();

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Production-Style CRUD</p>
          <h2>Todo management with routing, context, theming, and form handling</h2>
        </div>
        <p className="hero-copy">
          This board consumes the ASP.NET API, updates state immutably, and fixes the
          intentional technical-debt issues from the assignment brief.
        </p>
      </section>

      {error ? <div className="status-banner status-banner-error">{error}</div> : null}
      {isLoading ? <div className="status-banner">Loading todos...</div> : null}

      <section className="page-grid">
        <AddTodoForm />
        <TodoList
          todos={todos}
          oldestIncompleteId={oldestIncompleteId}
          onEdit={setEditingTodo}
        />
      </section>

      <section className="rule-grid">
        <article className="panel rule-card">
          <p className="eyebrow">Bonus Rule</p>
          <h3>High-Pressure Capacity</h3>
          <p>The board limits active todos to five and disables add when capacity is reached.</p>
        </article>
        <article className="panel rule-card">
          <p className="eyebrow">Bonus Rule</p>
          <h3>Sequential Integrity</h3>
          <p>Only the oldest incomplete task can be marked complete to enforce FIFO order.</p>
        </article>
        <article className="panel rule-card">
          <p className="eyebrow">Bonus Rule</p>
          <h3>Shadow Archive</h3>
          <p>Completed tasks disappear fifteen seconds after being toggled.</p>
        </article>
      </section>

      <EditTodoModal todo={editingTodo} onClose={() => setEditingTodo(null)} />
    </div>
  );
}
