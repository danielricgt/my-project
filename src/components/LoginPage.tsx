import React, { useEffect } from "react";
import { useAuthStore } from "../store/auth.store";

export const LoginPage = () => {
  const statusState = useAuthStore((state) => state.status);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const password = useAuthStore((state) => state.password);

  useEffect(() => {
    setTimeout(() => {
      logout();
    }, 4000);
  }, []);

  if (statusState === "checking") {
    return <h3>Loading</h3>;
  }

  return (
    <>

{statusState ==='authenticated' && (<h3>Hola</h3>)}

      {statusState === "authenticated" ? (
        <div>Autenticated as: {JSON.stringify(user, null, 2)} </div>
      ) : (
        <h1>Not Authenticated</h1>
      )}

      {statusState === "authenticated" ? (
        <button onClick={() => logout()}>Logout</button>
      ) : (
        <button onClick={() => login("da", "1234")}>Login</button>
      )}
    </>
  );
};
