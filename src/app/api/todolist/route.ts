import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Todolist from "@/database/models/Todolist";

// GET /api/todolist -> list every task with its comment count.
export async function GET() {
  try {
    await connectDB();

    // commentCount is computed on the fly with $lookup + $size so it is
    // never persisted in the task document (HU-03 requirement).
    const todos = await Todolist.aggregate([
      {
        $lookup: {
          from: "comments",
          localField: "_id",
          foreignField: "todoId",
          as: "comments",
        },
      },
      { $addFields: { commentCount: { $size: "$comments" } } },
      { $project: { comments: 0 } },
    ]);

    return NextResponse.json({ data: todos }, { status: 200 });
  } catch (error) {
    console.error("Error listing tasks:", error);
    return NextResponse.json(
      { error: "Error al listar las tareas" },
      { status: 500 },
    );
  }
}

// POST /api/todolist -> create a new task.
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const { title, state, startDate, endDate } = await request.json();

    if (!title || !state) {
      return NextResponse.json(
        { error: "El título y el estado son requeridos" },
        { status: 400 },
      );
    }

    const newTodo = await Todolist.create({ title, state, startDate, endDate });

    return NextResponse.json({ data: newTodo }, { status: 201 });
  } catch (error) {
    console.error("Error creating task:", error);
    return NextResponse.json(
      { error: "Error al crear la tarea" },
      { status: 500 },
    );
  }
}
