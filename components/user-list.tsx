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
  const [apiIsLoading, setApiIsLoading] = useState(true);

  useEffect(() => {
    setUsers(initialUsers);
    setApiIsLoading(false);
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
      <h1>User & Posts Dashboard</h1>

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search by name or email"
      />

      {apiIsLoading ? (
        <p>Loading users...</p>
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