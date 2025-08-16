import { useState, useEffect } from "react";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "user" | "manager";
  createdAt: string;
  updatedAt: string;
}

interface UseUsersReturn {
  users: User[];
  loading: boolean;
  error: string | null;
  createUser: (userData: {
    name: string;
    email: string;
    role?: string;
  }) => Promise<void>;
  refreshUsers: () => Promise<void>;
}

export function useUsers(): UseUsersReturn {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("/api/users");
      const data = await response.json();

      if (data.success) {
        setUsers(data.data);
      } else {
        setError(data.error || "Erro ao buscar usuários");
      }
    } catch (err) {
      setError("Erro de conexão");
    } finally {
      setLoading(false);
    }
  };

  const createUser = async (userData: {
    name: string;
    email: string;
    role?: string;
  }) => {
    try {
      setError(null);

      const response = await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (data.success) {
        // Atualizar a lista de usuários
        await fetchUsers();
        return;
      } else {
        setError(data.error || "Erro ao criar usuário");
      }
    } catch (err) {
      setError("Erro de conexão");
    }
  };

  const refreshUsers = fetchUsers;

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    loading,
    error,
    createUser,
    refreshUsers,
  };
}
