import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { apiFetch } from "../api/client.js";

export function useSheetChapters() {
  const { token } = useAuth();
  const [chapters, setChapters] = useState([]);
  const [loadErr, setLoadErr] = useState("");

  const reload = useCallback(async () => {
    if (!token) return;
    try {
      setLoadErr("");
      const data = await apiFetch("/api/sheet", { token });
      setChapters(data);
    } catch (e) {
      setLoadErr(e.message);
    }
  }, [token]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { chapters, loadErr, reload };
}
