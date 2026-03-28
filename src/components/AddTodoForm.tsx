import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useTodos } from "../hooks/useTodos";

type AddTodoValues = {
  title: string;
};

export default function AddTodoForm() {
  const navigate = useNavigate();
  const { addTodo, activeCount } = useTodos();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddTodoValues>();

  const isLimitReached = activeCount >= 5;

  const onSubmit = async (values: AddTodoValues) => {
    const success = await addTodo(values.title.trim());

    if (success) {
      reset();
      navigate("/", { replace: true });
    }
  };

  return (
    <section className="panel panel-accent">
      <p className="eyebrow">Add Todo</p>
      <h2>Capture the next meaningful task</h2>
      <form className="todo-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="field-group">
          <label htmlFor="title">Task title</label>
          <input
            id="title"
            type="text"
            placeholder="Prepare API integration"
            disabled={isLimitReached}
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

        <div className="form-footer">
          <p className="micro-copy">
            Active tasks: {activeCount}/5. Completed tasks auto-archive after 15 seconds.
          </p>
          <button
            className="button-link"
            type="submit"
            disabled={isSubmitting || isLimitReached}
          >
            {isLimitReached ? "Capacity Reached" : "Add Task"}
          </button>
        </div>
      </form>
    </section>
  );
}
