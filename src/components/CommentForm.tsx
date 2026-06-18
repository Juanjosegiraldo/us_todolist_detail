"use client";

// Form to add a comment in the detail view (HU-02). The input is cleared
// after a successful submit, as required by the user story.

import { useState } from "react";
import { Button, TextArea } from "@heroui/react";

interface CommentFormProps {
  onSubmit: (content: string) => Promise<void>;
  sending: boolean;
}

export const CommentForm = ({ onSubmit, sending }: CommentFormProps) => {
  const [content, setContent] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;

    try {
      await onSubmit(trimmed);
      // Clear the input only when the comment was saved successfully.
      setContent("");
    } catch {
      // The error is already exposed by the useComments hook; keep the text
      // so the user does not lose what they wrote.
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <TextArea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Escribe un comentario..."
        rows={3}
        required
      />
      <Button
        type="submit"
        variant="primary"
        isDisabled={sending || !content.trim()}
        className="self-end"
      >
        {sending ? "Enviando..." : "Comentar"}
      </Button>
    </form>
  );
};

export default CommentForm;
