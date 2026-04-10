"use client";

import { useEffect, useMemo, useState } from "react";
import { Post } from "@/lib/types";
import { useDashboardStore } from "@/store/dashboard-store";
import Link from "next/link";
import Pagination from "./pagination";
import AddPostForm from "./add-post-form";

interface PostListProps {
  userId: number;
  initialPosts: Post[];
}

const POSTS_PER_PAGE = 5;

export default function PostList({ userId, initialPosts }: PostListProps) {
  const { postsByUser, setPosts } = useDashboardStore();
  const [apiIsLoading, setApiIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const localPostsRaw =
      typeof window !== "undefined"
        ? localStorage.getItem(`local-posts-${userId}`)
        : null;

    const localPosts: Post[] = localPostsRaw ? JSON.parse(localPostsRaw) : [];

    setPosts(userId, [...localPosts, ...initialPosts]);
    setApiIsLoading(false);
  }, [initialPosts, setPosts, userId]);

  const allPosts = postsByUser[userId] || [];

  const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    const end = start + POSTS_PER_PAGE;
    return allPosts.slice(start, end);
  }, [allPosts, currentPage]);

  return (
    <div>
      <div style={{ marginBottom: "16px" }}>
        <Link href="/" className="button secondary">
          Back to Users
        </Link>
      </div>

      <h1>Posts by User {userId}</h1>

      <AddPostForm userId={userId} />

      {apiIsLoading ? (
        <p>Loading users...</p>
      ) : allPosts.length === 0 ? (
      <p>No posts found for this user.</p>   ) : (
        <>
          <div className="grid">
            {paginatedPosts.map((post) => (
              <div key={post.id} className="card">
                <h3>{post.title}</h3>
                <p>{post.body}</p>
                {post.isLocal && <small>Local Post</small>}
              </div>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}