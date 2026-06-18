// Service layer for comments: views NEVER call fetch directly, they use
// these functions (architecture requirement of the user story).

import type { CommentItem } from "@/types";

/** Fetches the comments of a task, ordered oldest first by the API. */
export const getCommentsByTodo = async (
  todoId: string,
): Promise<CommentItem[]> => {
  const res = await fetch(`/api/comments/${todoId}`);
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Error al listar los comentarios");
  }
  return json.data || [];
};

/** Creates a new comment for a task and returns the created document. */
export const createComment = async (
  todoId: string,
  content: string,
): Promise<CommentItem> => {
  const res = await fetch("/api/comments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ todoId, content }),
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "Error al crear el comentario");
  }
  return json.data;
};
