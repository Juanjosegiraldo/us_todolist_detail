"use client";

// Comment history of a task, oldest first (the API already sorts them).

import type { CommentItem } from "@/types";

interface CommentListProps {
  comments: CommentItem[];
}

/** Formats an ISO date as a readable local date + time. */
const formatDateTime = (iso: string) => new Date(iso).toLocaleString();

export const CommentList = ({ comments }: CommentListProps) => {
  // Exact empty-state message required by the user story.
  if (comments.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-black/20 p-4 text-center text-sm opacity-70 dark:border-white/25">
        No hay comentarios aún. ¡Sé el primero en comentar!
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {comments.map((comment) => (
        <li
          key={comment._id}
          className="rounded-xl border border-black/10 p-3 dark:border-white/15"
        >
          <p className="text-sm">{comment.content}</p>
          <p className="mt-1 text-xs opacity-60">
            {formatDateTime(comment.createdAt)}
          </p>
        </li>
      ))}
    </ul>
  );
};

export default CommentList;
