import { createContext, useContext, useState, useEffect } from "react";
import API from "../utils/api";
const Ctx = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (localStorage.getItem("token")) {
      API.get("/auth/me")
        .then((r) => setUser(r.data.user))
        .catch(() => localStorage.removeItem("token"))
        .finally(() => setLoading(false));
    } else setLoading(false);
  }, []);
  const login = async (d) => {
    const r = await API.post("/auth/login", d);
    localStorage.setItem("token", r.data.token);
    setUser(r.data.user);
  };
  const register = async (d) => {
    const r = await API.post("/auth/register", d);
    localStorage.setItem("token", r.data.token);
    setUser(r.data.user);
  };
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };
  return (
    <Ctx.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </Ctx.Provider>
  );
};
export const useAuth = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth outside provider");
  return c;
};
