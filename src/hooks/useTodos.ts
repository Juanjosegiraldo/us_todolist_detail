"use client";

// Custom hook that owns the state of the task list. Components only render
// what this hook exposes; all data access goes through the service layer.

import { useCallback, useEffect, useState } from "react";
import { createTodo, getTodos } from "@/services/todolist";
import type { NewTodo, Todo } from "@/types";

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // Bumping this counter re-runs the loading effect (used after mutations).
  const [version, setVersion] = useState(0);

  // Initial load when the view mounts, and again whenever version changes.
  useEffect(() => {
    // Ignore responses that resolve after the component unmounted.
    let cancelled = false;

    getTodos()
      .then((data) => {
        if (!cancelled) {
          setTodos(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Error al cargar las tareas",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [version]);

  /** Refreshes the list from the API by re-running the loading effect. */
  const reload = useCallback(() => setVersion((v) => v + 1), []);

  /** Creates a task and refreshes the list so commentCount stays accurate. */
  const addTodo = async (todo: NewTodo) => {
    await createTodo(todo);
    reload();
  };

  return { todos, loading, error, addTodo, reload };
};
