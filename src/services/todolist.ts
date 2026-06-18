// Service layer for tasks: views NEVER call fetch directly, they use
// these functions (architecture requirement of the user story).

import type { NewTodo, Todo } from "@/types";

/** Fetches every task with its comment count. */
export const getTodos = async (): Promise<Todo[]> => {
  const res = await fetch("/api/todolist");
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Error al listar las tareas");
  }
  return json.data || [];
};

/** Fetches a single task by id. Returns null when the task does not exist. */
export const getTodoById = async (id: string): Promise<Todo | null> => {
  const res = await fetch(`/api/todolist/${id}`);
  if (res.status === 404) {
    return null;
  }
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Error al consultar la tarea");
  }
  return json.data;
};

/** Creates a new task. */
export const createTodo = async (todo: NewTodo): Promise<Todo> => {
  const res = await fetch("/api/todolist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo),
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Error al crear la tarea");
  }
  return json.data;
};
