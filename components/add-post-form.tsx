"use client";

import { useState } from "react";
import { addPostSchema } from "@/lib/validation";
import { useDashboardStore } from "@/store/dashboard-store";

interface AddPostFormProps {
  userId: number;
}

export default function AddPostForm({ userId }: AddPostFormProps) {
  const { addLocalPost } = useDashboardStore();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState<{ title?: string; body?: string }>({});

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = addPostSchema.safeParse({ title, body });

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;

      setErrors({
        title: fieldErrors.title?.[0],
        body: fieldErrors.body?.[0],
      });
      return;
    }

    addLocalPost(userId, { title, body, isLocal: true });

    setTitle("");
    setBody("");
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="card form">
      <h2>Add New Post</h2>

      <label>
        Title:
        <input
          className="input"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        {errors.title && <p className="error">{errors.title}</p>}
      </label>

      <label>
        Body:
        <textarea
          className="input"
          rows={5}
          value={body}
          onChange={(event) => setBody(event.target.value)}
        />
        {errors.body && <p className="error">{errors.body}</p>}
      </label>

      <button type="submit" className="button">
        Add Post
      </button>
    </form>
  );
}