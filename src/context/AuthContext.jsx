import { createContext, useContext, useState } from "react";
import api from "../api";

const AuthContext = createContext(null);

// Convert role into lowercase
function normalizeUser(user) {
  if (!user) return null;

  return {
    ...user,
    role: user.role?.toLowerCase().trim()
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return normalizeUser(JSON.parse(localStorage.getItem("user")));
    } catch {
      return null;
    }
  });

  async function login(email, password) {
    const { data } = await api.post("/auth/login", {
      email,
      password
    });

    const loggedInUser = normalizeUser(data.user);

    if (!loggedInUser) {
      throw new Error("User information not received from server");
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(loggedInUser));

    setUser(loggedInUser);
  }

  async function register(form) {
    const { data } = await api.post("/auth/register", form);

    const registeredUser = normalizeUser(data.user);

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(registeredUser));

    setUser(registeredUser);
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);