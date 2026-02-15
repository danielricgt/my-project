import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { ReqResUserListResponse } from "../interfaces";

export const useUsers = () => {
  const [users, setUsers] = useState<ReqResUserListResponse[]>([]);
  const currentPageRef = useRef(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<Boolean>(true);

  const loadUsers = async (
    page: number = 1
  ): Promise<ReqResUserListResponse[]> => {
    try {
      setLoading(true);
      const { data } = await axios.get<ReqResUserListResponse[]>(
        "https://jsonplaceholder.typicode.com/users",
        {
          params: {
            page,
          },
        }
      );
      return data;
    } catch (error) {
      setError("Failed to load users");
      console.error(error);
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers(currentPageRef.current)
      .then((users) => setUsers(users))
      .catch((error) => console.error(error));
  }, []);



  const nextPage = async () => {
    currentPageRef.current++;
    const users = await loadUsers(currentPageRef.current);
    if (users.length > 0) {
      setUsers(users);
    } else {
      currentPageRef.current--;
    }
  };

  const previousPage = async () => {
    if (currentPageRef.current < 1) return;
    currentPageRef.current--;
    const users = await loadUsers(currentPageRef.current);
    setUsers(users);
  }

  return {
    users,
    nextPage,
    previousPage,
    error,
    loading
  }


} 
