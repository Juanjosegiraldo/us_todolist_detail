import { Schema, model, models, Model } from "mongoose";
import type { TodoState } from "@/types";

/** Shape of a task document in MongoDB. */
export interface ITodolist {
  title: string;
  state: TodoState;
  startDate?: Date;
  endDate?: Date;
}

const todolistSchema = new Schema<ITodolist>({
  title: {
    type: String,
    required: [true, "The title is required"],
    trim: true,
  },
  state: {
    type: String,
    enum: ["pending", "inProgress", "done"],
    required: [true, "The state is required"],
  },
  startDate: {
    type: Date,
  },
  endDate: {
    type: Date,
  },
});

// Reuse the compiled model on hot-reload to avoid OverwriteModelError.
const Todolist: Model<ITodolist> =
  (models.Todolist as Model<ITodolist>) ||
  model<ITodolist>("Todolist", todolistSchema);

export default Todolist;
