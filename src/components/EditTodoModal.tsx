import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../types/todo";

type EditTodoModalProps = {
  todo: Todo | null;
  onClose: () => void;
};

type EditTodoValues = {
  title: string;
};

export default function EditTodoModal({ todo, onClose }: EditTodoModalProps) {
  const navigate = useNavigate();
  const { updateTodo } = useTodos();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditTodoValues>({
    defaultValues: {
      title: todo?.title ?? "",
    },
  });

  useEffect(() => {
    reset({ title: todo?.title ?? "" });
  }, [reset, todo]);

  if (!todo) {
    return null;
  }

  const onSubmit = async (values: EditTodoValues) => {
    const success = await updateTodo(todo.id, {
      title: values.title.trim(),
      completed: todo.completed,
    });

    if (success) {
      onClose();
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="modal-overlay" role="presentation">
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="edit-title">
        <span className="modal-pill">Edit Todo</span>
        <h2 id="edit-title">Refine task wording</h2>
        <form className="todo-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="field-group">
            <label htmlFor="edit-title-input">Task title</label>
            <input
              id="edit-title-input"
              type="text"
              {...register("title", {
                required: "A task title is required.",
                minLength: {
                  value: 3,
                  message: "Use at least 3 characters.",
                },
              })}
            />
            {errors.title ? <p className="field-error">{errors.title.message}</p> : null}
          </div>

          <div className="modal-actions">
            <button className="button-chip" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="button-link" type="submit" disabled={isSubmitting}>
              Save Changes
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
