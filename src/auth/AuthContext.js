import { createContext, useState } from "react";
// import { attachToken } from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(
    sessionStorage.getItem("token")
  );
  const [role, setRole] = useState(
    sessionStorage.getItem("role")
  );

  const login = (jwt, role) => {
    sessionStorage.setItem("token", jwt);
    sessionStorage.setItem("role", role);
    // attachToken(jwt);
    setToken(jwt);
    setRole(role);
    console.log("User logged in with role:", role);
    console.log("Token set to:", jwt);
  };

  const signout = () => {
    sessionStorage.clear();
    // attachToken(null);
    setToken(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ token, role, login, signout }}>
      {children}
    </AuthContext.Provider>
  );
};
