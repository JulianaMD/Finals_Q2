import { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";
import type { Todo, TodoUpdates } from "../types/todo";

type TodoContextValue = {
  todos: Todo[];
  isLoading: boolean;
  error: string | null;
  activeCount: number;
  oldestIncompleteId: string | null;
  fetchTodos: () => Promise<void>;
  addTodo: (title: string) => Promise<boolean>;
  updateTodo: (id: string, updates: TodoUpdates) => Promise<boolean>;
  toggleTodo: (id: string) => Promise<boolean>;
  deleteTodo: (id: string) => Promise<boolean>;
};

const TodoContext = createContext<TodoContextValue | undefined>(undefined);
const API_URL = "http://localhost:5000/api/todos";

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const archiveTimers = useRef<Map<string, number>>(new Map());

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const oldestIncompleteId = todos.find((todo) => !todo.completed)?.id ?? null;

  const clearArchiveTimer = (id: string) => {
    const timer = archiveTimers.current.get(id);

    if (timer) {
      window.clearTimeout(timer);
      archiveTimers.current.delete(id);
    }
  };

  const deleteTodo = async (id: string) => {
    setError(null);

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok && response.status !== 404) {
        throw new Error("Unable to delete todo.");
      }

      clearArchiveTimer(id);
      setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));

      return true;
    } catch (caughtError) {
      setError(
        caughtError instanceof Error ? caughtError.message : "Unable to delete todo.",
      );
      return false;
    }
  };

  const scheduleArchive = (id: string) => {
    clearArchiveTimer(id);
    const timer = window.setTimeout(() => {
      void deleteTodo(id);
    }, 15000);
    archiveTimers.current.set(id, timer);
  };

  const fetchTodos = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load todos.");
      }

      const data: Todo[] = await response.json();
      setTodos(data);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error ? caughtError.message : "Unable to load todos.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const addTodo = async (title: string) => {
    if (activeCount >= 5) {
      setError("Focus-Flow limit reached. Complete a task before adding a new one.");
      return false;
    }

    setError(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, completed: false }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message ?? "Unable to add todo.");
      }

      const createdTodo: Todo = await response.json();
      setTodos((currentTodos) => [...currentTodos, createdTodo]);
      return true;
    } catch (caughtError) {
      setError(
        caughtError instanceof Error ? caughtError.message : "Unable to add todo.",
      );
      return false;
    }
  };

  const updateTodo = async (id: string, updates: TodoUpdates) => {
    setError(null);

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message ?? "Unable to update todo.");
      }

      const updatedTodo: Todo = await response.json();

      setTodos((currentTodos) =>
        currentTodos.map((todo) => (todo.id === id ? updatedTodo : todo)),
      );

      if (updatedTodo.completed) {
        scheduleArchive(id);
      } else {
        clearArchiveTimer(id);
      }

      return true;
    } catch (caughtError) {
      setError(
        caughtError instanceof Error ? caughtError.message : "Unable to update todo.",
      );
      return false;
    }
  };

  const toggleTodo = async (id: string) => {
    const todo = todos.find((item) => item.id === id);

    if (!todo) {
      setError("Todo not found.");
      return false;
    }

    if (!todo.completed && oldestIncompleteId && oldestIncompleteId !== id) {
      setError("Focus-Flow rule: complete the oldest active task first.");
      return false;
    }

    return updateTodo(id, {
      title: todo.title,
      completed: !todo.completed,
    });
  };

  useEffect(() => {
    void fetchTodos();

    return () => {
      archiveTimers.current.forEach((timer) => window.clearTimeout(timer));
      archiveTimers.current.clear();
    };
  }, []);

  return (
    <TodoContext.Provider
      value={{
        todos,
        isLoading,
        error,
        activeCount,
        oldestIncompleteId,
        fetchTodos,
        addTodo,
        updateTodo,
        toggleTodo,
        deleteTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodoContext() {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodoContext must be used inside TodoProvider.");
  }

  return context;
}
