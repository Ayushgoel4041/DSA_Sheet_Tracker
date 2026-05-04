import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";

export default function AppLayout() {
  return (
    <div className="app-root">
      <Navbar />
      <main className="app-main">
        <div className="shell">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
