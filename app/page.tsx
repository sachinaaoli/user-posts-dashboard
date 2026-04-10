import { getUsers } from "@/lib/api";
import UserList from "@/components/user-list";

export default async function HomePage() {
  try {
    const users = await getUsers();
    return <UserList initialUsers={users} />;
  } catch {
    return (
      <main className="container">
        <h1>User Dashboard</h1>
        <p>Something went wrong</p>
      </main>
    );
  }
}