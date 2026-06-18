import { Schema, model, models, Model, Types } from "mongoose";

/** Shape of a comment document in MongoDB (HU-02). */
export interface IComment {
  todoId: Types.ObjectId;
  content: string;
  createdAt?: Date;
}

const commentSchema = new Schema<IComment>(
  {
    // Reference to the task this comment belongs to.
    todoId: {
      type: Schema.Types.ObjectId,
      ref: "Todolist",
      required: [true, "The todoId is required"],
    },
    content: {
      type: String,
      required: [true, "The content is required"],
      trim: true,
    },
  },
  // Mongoose fills createdAt automatically; updatedAt is not needed.
  { timestamps: { createdAt: true, updatedAt: false } },
);

// Reuse the compiled model on hot-reload to avoid OverwriteModelError.
const Comment: Model<IComment> =
  (models.Comment as Model<IComment>) || model<IComment>("Comment", commentSchema);

export default Comment;
