"use client";

// Main view (/): task list + creation form. All data flows through the
// useTodos custom hook -> services -> API routes -> MongoDB.

import { Spinner } from "@heroui/react";
import { useTodos } from "@/hooks/useTodos";
import TodoCard from "@/components/TodoCard";
import TodoForm from "@/components/TodoForm";

export default function Home() {
  const { todos, loading, error, addTodo } = useTodos();

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h2 className="mb-3 text-lg font-semibold">Crear tarea</h2>
        <TodoForm onCreate={addTodo} />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Mis tareas</h2>

        {loading && (
          <div className="flex justify-center py-10">
            <Spinner aria-label="Cargando tareas" />
          </div>
        )}

        {error && <p className="text-sm text-red-500">{error}</p>}

        {!loading && !error && todos.length === 0 && (
          <p className="py-6 text-center text-sm opacity-70">
            No hay tareas todavía. ¡Crea la primera!
          </p>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {todos.map((todo) => (
            <TodoCard key={todo._id} todo={todo} />
          ))}
        </div>
      </section>
    </div>
  );
}
