"use client";

import { create } from "zustand";
import { Post, User } from "@/lib/types";

interface DashboardState {
  users: User[];
  postsByUser: Record<number, Post[]>;
  setUsers: (users: User[]) => void;
  setPosts: (userId: number, posts: Post[]) => void;
  addLocalPost: (userId: number, post: Omit<Post, "id" | "userId">) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  users: [],
  postsByUser: {},

  setUsers: (users) => set({ users }),

  setPosts: (userId, posts) =>
    set((state) => ({
      postsByUser: {
        ...state.postsByUser,
        [userId]: posts,
      },
    })),

  addLocalPost: (userId, post) =>
    set((state) => {
      const existingPosts = state.postsByUser[userId] || [];
      const localPost: Post = {
        id: Date.now(),
        userId,
        title: post.title,
        body: post.body,
        isLocal: true,
      };

      const updatedPosts = [localPost, ...existingPosts];

      if (typeof window !== "undefined") {
        localStorage.setItem(
          `local-posts-${userId}`,
          JSON.stringify(
            updatedPosts.filter((item) => item.isLocal)
          )
        );
      }

      return {
        postsByUser: {
          ...state.postsByUser,
          [userId]: updatedPosts,
        },
      };
    }),
}));