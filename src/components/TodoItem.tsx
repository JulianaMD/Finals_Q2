import { useNavigate } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../types/todo";

type TodoItemProps = {
  todo: Todo;
  isLocked: boolean;
  onEdit: (todo: Todo) => void;
};

export default function TodoItem({ todo, isLocked, onEdit }: TodoItemProps) {
  const navigate = useNavigate();
  const { deleteTodo, toggleTodo } = useTodos();

  const handleToggle = async () => {
    const success = await toggleTodo(todo.id);

    if (success) {
      navigate("/", { replace: true });
    }
  };

  const handleDelete = async () => {
    const success = await deleteTodo(todo.id);

    if (success) {
      navigate("/", { replace: true });
    }
  };

  return (
    <li className={todo.completed ? "todo-item todo-item-complete" : "todo-item"}>
      <div>
        <p className="todo-title">{todo.title}</p>
        <p className="todo-meta">
          {todo.completed
            ? "Completed. Auto-archive in 15 seconds."
            : isLocked
              ? "Locked by FIFO rule. Complete older tasks first."
              : "Ready for action."}
        </p>
      </div>

      <div className="todo-actions">
        <button
          className="button-chip"
          type="button"
          onClick={handleToggle}
          disabled={!todo.completed && isLocked}
        >
          {todo.completed ? "Undo" : "Toggle"}
        </button>
        <button className="button-chip" type="button" onClick={() => onEdit(todo)}>
          Edit
        </button>
        <button className="button-chip button-chip-danger" type="button" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </li>
  );
}
