import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { apiFetch } from "../api/client.js";

const AuthContext = createContext(null);

const STORAGE_KEY = "dsa-sheet-auth";

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => localStorage.getItem(STORAGE_KEY) || null);
  const [user, setUser] = useState(null);
  const [completedProblems, setCompletedProblems] = useState(() => new Set());
  const [booting, setBooting] = useState(true);

  const setToken = useCallback((t) => {
    setTokenState(t);
    if (t) localStorage.setItem(STORAGE_KEY, t);
    else localStorage.removeItem(STORAGE_KEY);
  }, []);

  const persistCompleted = useCallback((ids) => {
    const s = new Set(ids.map(String));
    setCompletedProblems(s);
    setUser((u) => (u ? { ...u, completedProblems: [...s] } : u));
  }, []);

  useEffect(() => {
    async function hydrate() {
      if (!token) {
        setBooting(false);
        return;
      }
      try {
        const me = await apiFetch("/api/auth/me", { token });
        setUser({ id: me.id, email: me.email });
        persistCompleted(me.completedProblems || []);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
        setTokenState(null);
        setUser(null);
      } finally {
        setBooting(false);
      }
    }
    hydrate();
  }, [token, persistCompleted]);

  const login = useCallback(
    async (payload) => {
      const data = await apiFetch("/api/auth/login", { method: "POST", body: payload });
      setToken(data.token);
      setUser({ id: data.user.id, email: data.user.email });
      persistCompleted(data.user.completedProblems || []);
      return data;
    },
    [setToken, persistCompleted]
  );

  const register = useCallback(
    async (payload) => {
      const data = await apiFetch("/api/auth/register", { method: "POST", body: payload });
      setToken(data.token);
      setUser({ id: data.user.id, email: data.user.email });
      persistCompleted(data.user.completedProblems || []);
      return data;
    },
    [setToken, persistCompleted]
  );

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setTokenState(null);
    setUser(null);
    setCompletedProblems(new Set());
  }, []);

  const toggleProblem = useCallback(
    async (problemId) => {
      const data = await apiFetch("/api/progress/toggle", {
        token,
        method: "PATCH",
        body: { problemId },
      });
      persistCompleted(data.completedProblems);
    },
    [token, persistCompleted]
  );

  const value = useMemo(
    () => ({
      booting,
      token,
      user,
      completedProblems,
      login,
      register,
      logout,
      toggleProblem,
    }),
    [
      booting,
      token,
      user,
      completedProblems,
      login,
      register,
      logout,
      toggleProblem,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
