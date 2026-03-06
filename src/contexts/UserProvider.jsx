//UserProvider.jsx

import { useContext, useState } from "react";
import { UserContext } from "./UserContext";

export function UserProvider({ children }) {
  const initialUser = {
    isLoggedIn: false,
    name: "",
    email: "",
    role: "",
  };

  const API_URL = import.meta.env.VITE_API_URL;

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("session");
    return saved ? JSON.parse(saved) : initialUser;
  });

  const login = async (email, password) => {
    try {
      const result = await fetch(`${API_URL}/api/user/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      if (!result.ok) return false;

      const profileResult = await fetch(`${API_URL}/api/user/profile`, {
        method: "GET",
        credentials: "include",
      });

      if (!profileResult.ok) return false;

      const profile = await profileResult.json();

      const newUser = {
        isLoggedIn: true,
        name: profile.username || "",
        email: profile.email || "",
        role: profile.role || "",
      };

      setUser(newUser);
      localStorage.setItem("session", JSON.stringify(newUser));
      return true;
    } catch (error) {
      return false;
    }
  };

  const logout = async () => {
    await fetch(`${API_URL}/api/user/logout`, {
      method: "POST",
      credentials: "include",
    });

    const newUser = {
      isLoggedIn: false,
      name: "",
      email: "",
      role: "",
    };

    setUser(newUser);
    localStorage.setItem("session", JSON.stringify(newUser));
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}