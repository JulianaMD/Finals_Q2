import type { Todo } from "../types/todo";
import TodoItem from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  oldestIncompleteId: string | null;
  onEdit: (todo: Todo) => void;
};

export default function TodoList({
  todos,
  oldestIncompleteId,
  onEdit,
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <section className="panel empty-panel">
        <p className="eyebrow">Empty State</p>
        <h2>No tasks yet</h2>
        <p>Create your first todo to start the workflow.</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Todo List</p>
          <h2>Track progress with immutable updates</h2>
        </div>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            isLocked={
              !todo.completed &&
              oldestIncompleteId !== null &&
              oldestIncompleteId !== todo.id
            }
            onEdit={onEdit}
          />
        ))}
      </ul>
    </section>
  );
}
