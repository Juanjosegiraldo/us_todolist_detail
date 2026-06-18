import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";
import connectDB from "@/lib/mongodb";
import Comment from "@/database/models/Comment";

// In Next.js 15+ route params are async and must be awaited.
type Context = { params: Promise<{ todoId: string }> };

// GET /api/comments/[todoId] -> comments of a task, oldest first (HU-02).
export async function GET(_request: NextRequest, { params }: Context) {
  try {
    await connectDB();
    const { todoId } = await params;

    if (!Types.ObjectId.isValid(todoId)) {
      return NextResponse.json(
        { error: "El todoId no es válido" },
        { status: 400 },
      );
    }

    // Sorted ascending by createdAt as the user story requires.
    const comments = await Comment.find({ todoId }).sort({ createdAt: 1 });

    return NextResponse.json({ data: comments }, { status: 200 });
  } catch (error) {
    console.error("Error listing comments:", error);
    return NextResponse.json(
      { error: "Error al listar los comentarios" },
      { status: 500 },
    );
  }
}
