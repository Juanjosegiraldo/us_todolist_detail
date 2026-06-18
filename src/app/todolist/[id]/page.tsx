"use client";

// Detail view (/todolist/[id]): full task info + comment history (HU-01/HU-02).
// The id comes from the dynamic URL segment via useParams().

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Card, Chip, Spinner } from "@heroui/react";
import { getTodoById } from "@/services/todolist";
import { useComments } from "@/hooks/useComments";
import CommentForm from "@/components/CommentForm";
import CommentList from "@/components/CommentList";
import type { Todo, TodoState } from "@/types";

// Visual mapping for each task state (kept in sync with TodoCard).
const STATE_UI: Record<
  TodoState,
  { label: string; color: "warning" | "accent" | "success" }
> = {
  pending: { label: "Pendiente", color: "warning" },
  inProgress: { label: "En progreso", color: "accent" },
  done: { label: "Completada", color: "success" },
};

/** Formats an ISO date as a readable local date, or null when absent. */
const formatDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString() : null;

export default function TodoDetailPage() {
  // Dynamic route param read on the client, as the user story requires.
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [todo, setTodo] = useState<Todo | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Comment history handled entirely by the custom hook.
  const { comments, loading: loadingComments, sending, error, addComment } =
    useComments(id);

  // Initial load of the task when the view mounts.
  useEffect(() => {
    if (!id) return;

    const loadTodo = async () => {
      try {
        setLoading(true);
        const data = await getTodoById(id);
        if (data) {
          setTodo(data);
        } else {
          setNotFound(true);
        }
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    loadTodo();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner aria-label="Cargando tarea" />
      </div>
    );
  }

  // Exact error message required by the user story.
  if (notFound || !todo) {
    return (
      <div className="flex flex-col items-center gap-4 py-16">
        <p className="text-lg font-medium">Tarea no encontrada.</p>
        <Button variant="ghost" onPress={() => router.push("/")}>
          ← Volver al listado
        </Button>
      </div>
    );
  }

  const stateUi = STATE_UI[todo.state] ?? STATE_UI.pending;

  return (
    <div className="flex flex-col gap-8">
      <Button variant="ghost" className="self-start" onPress={() => router.push("/")}>
        ← Volver al listado
      </Button>

      {/* Task information */}
      <Card>
        <Card.Header className="flex items-start justify-between gap-2">
          <Card.Title>{todo.title}</Card.Title>
          <Chip color={stateUi.color}>
            <Chip.Label>{stateUi.label}</Chip.Label>
          </Chip>
        </Card.Header>
        <Card.Content className="flex flex-col gap-1 text-sm">
          {formatDate(todo.startDate) && (
            <p>
              <strong>Fecha de inicio:</strong> {formatDate(todo.startDate)}
            </p>
          )}
          {formatDate(todo.endDate) && (
            <p>
              <strong>Fecha de fin:</strong> {formatDate(todo.endDate)}
            </p>
          )}
        </Card.Content>
      </Card>

      {/* Comment history */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Comentarios</h2>

        {loadingComments ? (
          <div className="flex justify-center py-6">
            <Spinner aria-label="Cargando comentarios" />
          </div>
        ) : (
          <CommentList comments={comments} />
        )}

        {error && <p className="text-sm text-red-500">{error}</p>}

        <CommentForm onSubmit={addComment} sending={sending} />
      </section>
    </div>
  );
}
