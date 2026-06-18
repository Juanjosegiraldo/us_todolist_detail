"use client";

// Card of a single task in the main list. The "Ver detalles" button navigates
// programmatically with useRouter (mandatory in HU-01 — <Link> is not allowed).

import { useRouter } from "next/navigation";
import { Button, Card, Chip } from "@heroui/react";
import type { Todo, TodoState } from "@/types";

interface TodoCardProps {
  todo: Todo;
}

// Visual mapping for each task state.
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

export const TodoCard = ({ todo }: TodoCardProps) => {
  const router = useRouter();
  const stateUi = STATE_UI[todo.state] ?? STATE_UI.pending;

  return (
    <Card className="w-full">
      <Card.Header className="flex items-start justify-between gap-2">
        <Card.Title>{todo.title}</Card.Title>
        <Chip color={stateUi.color}>
          <Chip.Label>{stateUi.label}</Chip.Label>
        </Chip>
      </Card.Header>

      <Card.Content className="flex flex-col gap-1 text-sm">
        {formatDate(todo.startDate) && (
          <p>
            <strong>Inicio:</strong> {formatDate(todo.startDate)}
          </p>
        )}
        {formatDate(todo.endDate) && (
          <p>
            <strong>Fin:</strong> {formatDate(todo.endDate)}
          </p>
        )}
        {/* HU-03 (optional): comment count computed by the API. */}
        <p className="opacity-70">
          💬 {todo.commentCount ?? 0}{" "}
          {todo.commentCount === 1 ? "comentario" : "comentarios"}
        </p>
      </Card.Content>

      <Card.Footer>
        <Button
          variant="primary"
          // Programmatic navigation to the dynamic detail route (HU-01).
          onPress={() => router.push(`/todolist/${todo._id}`)}
        >
          Ver detalles
        </Button>
      </Card.Footer>
    </Card>
  );
};

export default TodoCard;
