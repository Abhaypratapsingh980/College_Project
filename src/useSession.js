import { useState } from "react";
import { read } from "./data";

export default function useSession() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("sc_session") || "null"),
  );
  const login = (email, password) => {
    const found = read("sc_users").find(
      (u) => u.email === email && u.password === password,
    );
    if (!found) return false;
    const session = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
      studentId: found.studentId,
    };
    localStorage.setItem("sc_session", JSON.stringify(session));
    setUser(session);
    return true;
  };
  const logout = () => {
    localStorage.removeItem("sc_session");
    setUser(null);
  };
  return { user, login, logout };
}
