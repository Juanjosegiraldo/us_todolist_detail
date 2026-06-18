"use client";

// Form to create a new task from the main view. It only reports the data
// upward through onCreate; persistence lives in the useTodos hook.

import { useState } from "react";
import { Button, Input } from "@heroui/react";
import type { NewTodo, TodoState } from "@/types";

interface TodoFormProps {
  onCreate: (todo: NewTodo) => Promise<void>;
}

export const TodoForm = ({ onCreate }: TodoFormProps) => {
  const [title, setTitle] = useState("");
  const [state, setState] = useState<TodoState>("pending");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;

    try {
      setSubmitting(true);
      await onCreate({
        title: title.trim(),
        state,
        // Empty strings would fail Mongoose date casting, send undefined instead.
        startDate: startDate || undefined,
        endDate: endDate || undefined,
      });
      // Reset the form after a successful creation.
      setTitle("");
      setState("pending");
      setStartDate("");
      setEndDate("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap items-end gap-3 rounded-2xl border border-black/10 p-4 dark:border-white/15"
    >
      <div className="flex min-w-48 flex-1 flex-col gap-1">
        <label htmlFor="title" className="text-sm font-medium">
          Título
        </label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nueva tarea..."
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="state" className="text-sm font-medium">
          Estado
        </label>
        <select
          id="state"
          value={state}
          onChange={(e) => setState(e.target.value as TodoState)}
          className="h-9 rounded-lg border border-black/15 bg-transparent px-2 text-sm dark:border-white/20"
        >
          <option value="pending">Pendiente</option>
          <option value="inProgress">En progreso</option>
          <option value="done">Completada</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="startDate" className="text-sm font-medium">
          Fecha de inicio
        </label>
        <Input
          id="startDate"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="endDate" className="text-sm font-medium">
          Fecha de fin
        </label>
        <Input
          id="endDate"
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      <Button type="submit" variant="primary" isDisabled={submitting}>
        {submitting ? "Creando..." : "Agregar tarea"}
      </Button>
    </form>
  );
};

export default TodoForm;
