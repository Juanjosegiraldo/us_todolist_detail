// Shared types used across services, hooks and components.

/** Possible states of a task, as defined by the user story. */
export type TodoState = "pending" | "inProgress" | "done";

/** A task as it is returned by the API (MongoDB document serialized to JSON). */
export interface Todo {
  _id: string;
  title: string;
  state: TodoState;
  startDate?: string;
  endDate?: string;
  /** Computed on the API with an aggregation — never stored in the document (HU-03). */
  commentCount?: number;
}

/** Payload used to create a new task (no _id yet). */
export interface NewTodo {
  title: string;
  state: TodoState;
  startDate?: string;
  endDate?: string;
}

/** A comment as it is returned by the API. */
export interface CommentItem {
  _id: string;
  todoId: string;
  content: string;
  createdAt: string;
}
