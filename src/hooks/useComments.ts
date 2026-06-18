"use client";

// Custom hook that owns the comment history of a task (HU-02).

import { useEffect, useState } from "react";
import { createComment, getCommentsByTodo } from "@/services/comments";
import type { CommentItem } from "@/types";

export const useComments = (todoId: string | undefined) => {
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initial load of the history when the detail view mounts.
  useEffect(() => {
    if (!todoId) return;

    const loadComments = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getCommentsByTodo(todoId);
        setComments(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Error al cargar los comentarios",
        );
      } finally {
        setLoading(false);
      }
    };

    loadComments();
  }, [todoId]);

  /**
   * Persists a new comment and appends it at the end of the history,
   * without reloading the page (user story requirement).
   */
  const addComment = async (content: string) => {
    if (!todoId) return;
    try {
      setSending(true);
      setError(null);
      const created = await createComment(todoId, content);
      setComments((prev) => [...prev, created]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al crear el comentario",
      );
      throw err;
    } finally {
      setSending(false);
    }
  };

  return { comments, loading, sending, error, addComment };
};
