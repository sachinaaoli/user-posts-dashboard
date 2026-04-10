import { getPostsByUserId } from "@/lib/api";
import PostList from "@/components/post-list";

interface UserPostsPageProps {
  params: Promise<{ id: string }>;
}

export default async function UserPostsPage({
  params,
}: UserPostsPageProps) {
  const { id } = await params;

  try {
    const posts = await getPostsByUserId(id);

    return (
      <main className="container">
        <PostList userId={Number(id)} initialPosts={posts} />
      </main>
    );
  } catch {
    return (
      <main className="container">
        <p>Something went wrong</p>
      </main>
    );
  }
}