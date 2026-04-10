"use client";

import { useEffect, useMemo, useState } from "react";
import { User } from "@/lib/types";
import { useDashboardStore } from "@/store/dashboard-store";
import UserCard from "./user-card";
import SearchBar from "./search-bar";

interface UserListProps {
  initialUsers: User[];
}

export default function UserList({ initialUsers }: UserListProps) {
  const { users, setUsers } = useDashboardStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoadingUsers, setisLoadingUsers] = useState(true);

  useEffect(() => {
    setUsers(initialUsers);
    setisLoadingUsers(false);
  }, [initialUsers, setUsers]);

  const filteredUsers = useMemo(() => {
    const value = searchTerm.toLowerCase();

    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(value) ||
        user.email.toLowerCase().includes(value)
    );
  }, [users, searchTerm]);

  return (
    <main className="container">
      <h1>Sachina's User Dashboard</h1>
       <p>Total Users: {users.length}</p>
      <SearchBar
        value={searchTerm}
  onChange={setSearchTerm}
placeholder="Search users by name or email..."
/>

      {isLoadingUsers ? (
<p>Fetching users, please wait...</p>
      ) : filteredUsers.length > 0 ? (
        <div className="grid">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      ) : (
        <p>No users found</p>
      )}
    </main>
  );
}