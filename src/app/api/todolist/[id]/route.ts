import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";
import connectDB from "@/lib/mongodb";
import Todolist from "@/database/models/Todolist";

// In Next.js 15+ route params are async and must be awaited.
type Context = { params: Promise<{ id: string }> };

// GET /api/todolist/[id] -> fetch a single task by its MongoDB _id (HU-01).
export async function GET(_request: NextRequest, { params }: Context) {
  try {
    await connectDB();
    const { id } = await params;

    // An invalid ObjectId would make findById throw, so it is treated as 404.
    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Tarea no encontrada." },
        { status: 404 },
      );
    }

    const todo = await Todolist.findById(id);

    if (!todo) {
      return NextResponse.json(
        { error: "Tarea no encontrada." },
        { status: 404 },
      );
    }

    return NextResponse.json({ data: todo }, { status: 200 });
  } catch (error) {
    console.error("Error fetching task:", error);
    return NextResponse.json(
      { error: "Error al consultar la tarea" },
      { status: 500 },
    );
  }
}

// PUT /api/todolist/[id] -> update a task.
export async function PUT(request: NextRequest, { params }: Context) {
  try {
    await connectDB();
    const { id } = await params;
    const body = await request.json();

    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Tarea no encontrada." },
        { status: 404 },
      );
    }

    const updated = await Todolist.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return NextResponse.json(
        { error: "Tarea no encontrada." },
        { status: 404 },
      );
    }

    return NextResponse.json({ data: updated }, { status: 200 });
  } catch (error) {
    console.error("Error updating task:", error);
    return NextResponse.json(
      { error: "Error al actualizar la tarea" },
      { status: 500 },
    );
  }
}

// DELETE /api/todolist/[id] -> delete a task.
export async function DELETE(_request: NextRequest, { params }: Context) {
  try {
    await connectDB();
    const { id } = await params;

    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Tarea no encontrada." },
        { status: 404 },
      );
    }

    const deleted = await Todolist.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        { error: "Tarea no encontrada." },
        { status: 404 },
      );
    }

    return NextResponse.json({ data: deleted }, { status: 200 });
  } catch (error) {
    console.error("Error deleting task:", error);
    return NextResponse.json(
      { error: "Error al eliminar la tarea" },
      { status: 500 },
    );
  }
}
