import Link from "next/link";
import { User } from "@/lib/types";

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <div className="card">
      <h2>{user.name}</h2>
      <p>User ID: {user.id}</p>
      <p>{user.email}</p>
      <p>{user.company.name}</p>
      <Link href={`/users/${user.id}`} className="button">
        View User Posts
      </Link>
    </div>
  );
}