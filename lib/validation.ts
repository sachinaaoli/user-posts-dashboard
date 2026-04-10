import { z } from "zod";

export const addPostSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be less than 100 characters"),
  body: z
    .string()
    .min(10, "Body must be at least 10 characters")
    .max(500, "Body must be less than 500 characters"),
});

export type AddPostFormValues = z.infer<typeof addPostSchema>;