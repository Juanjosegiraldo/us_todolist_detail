import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";
import connectDB from "@/lib/mongodb";
import Comment from "@/database/models/Comment";
import Todolist from "@/database/models/Todolist";

// POST /api/comments -> create a new comment for a task (HU-02).
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const { todoId, content } = await request.json();

    if (!todoId || !content?.trim()) {
      return NextResponse.json(
        { error: "El todoId y el contenido son requeridos" },
        { status: 400 },
      );
    }

    if (!Types.ObjectId.isValid(todoId)) {
      return NextResponse.json(
        { error: "El todoId no es válido" },
        { status: 400 },
      );
    }

    // Reject comments pointing to a task that does not exist.
    const todoExists = await Todolist.exists({ _id: todoId });
    if (!todoExists) {
      return NextResponse.json(
        { error: "Tarea no encontrada." },
        { status: 404 },
      );
    }

    const newComment = await Comment.create({ todoId, content: content.trim() });

    return NextResponse.json({ data: newComment }, { status: 201 });
  } catch (error) {
    console.error("Error creating comment:", error);
    return NextResponse.json(
      { error: "Error al crear el comentario" },
      { status: 500 },
    );
  }
}
