import React from "react";
import { useUsers } from "../hooks";
import { UserRow } from "./UserRow";

export const UsersPage = () => {
  const { users, previousPage, loading, error, nextPage } = useUsers();
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <h3>Users:</h3>
      <table>
        <thead>
          <tr>
            <th>Avatar</th>
            <th>Hombre</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UserRow key={user.id} user={user} />
          ))}
        </tbody>
      </table>

      <br />

      <div>
        <button onClick={() => previousPage()}>Previous</button>
        <button onClick={nextPage}>Next</button>
      </div>
    </>
  );
};




