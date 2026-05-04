import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import AppLayout from "./components/AppLayout.jsx";
import Login from "./pages/Login.jsx";
import Profile from "./pages/Profile.jsx";
import Topics from "./pages/Topics.jsx";
import Progress from "./pages/Progress.jsx";

function Protected({ children }) {
  const { token, booting } = useAuth();
  if (booting) {
    return (
      <div className="shell" style={{ display: "flex", alignItems: "center", minHeight: "50vh" }}>
        <p className="muted" style={{ color: "var(--muted)" }}>
          Loading…
        </p>
      </div>
    );
  }
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <Protected>
            <AppLayout />
          </Protected>
        }
      >
        <Route index element={<Navigate to="/topics" replace />} />
        <Route path="topics" element={<Topics />} />
        <Route path="progress" element={<Progress />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<Navigate to="/topics" replace />} />
    </Routes>
  );
}
