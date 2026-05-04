import { useMemo } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useSheetChapters } from "../hooks/useSheetChapters.js";

function initialFromEmail(email) {
  if (!email) return "?";
  const c = email.trim()[0];
  return c ? c.toUpperCase() : "?";
}

export default function Profile() {
  const { user, logout, completedProblems } = useAuth();
  const { chapters, loadErr } = useSheetChapters();

  const stats = useMemo(() => {
    let total = 0;
    let done = 0;
    for (const ch of chapters) {
      for (const p of ch.problems || []) {
        total++;
        if (completedProblems.has(String(p._id))) done++;
      }
    }
    const topicsTouched = chapters.filter((ch) =>
      (ch.problems || []).some((p) => completedProblems.has(String(p._id)))
    ).length;
    return { total, done, topicsTouched, topicCount: chapters.length };
  }, [chapters, completedProblems]);

  const pct = stats.total === 0 ? 0 : Math.round((stats.done / stats.total) * 100);

  return (
    <>
      <header className="page-header">
        <h1 className="page-title">Profile</h1>
        <p className="page-sub">Account and a quick snapshot of your DSA progress.</p>
      </header>

      {loadErr ? <div className="error-text" style={{ marginBottom: "1rem" }}>{loadErr}</div> : null}

      <div className="card profile-hero">
        <div className="profile-avatar" aria-hidden>
          {initialFromEmail(user?.email)}
        </div>
        <div className="profile-hero-text">
          <h2 className="profile-email">{user?.email}</h2>
          <p className="page-sub" style={{ margin: 0 }}>
            Student account · progress is stored on the server and restored on every login.
          </p>
        </div>
      </div>

      <div className="profile-stats-grid">
        <div className="card profile-stat">
          <span className="profile-stat-label">Problems solved</span>
          <span className="profile-stat-value">
            {stats.done}
            <span className="profile-stat-den"> / {stats.total}</span>
          </span>
        </div>
        <div className="card profile-stat">
          <span className="profile-stat-label">Overall completion</span>
          <span className="profile-stat-value">{pct}%</span>
        </div>
        <div className="card profile-stat">
          <span className="profile-stat-label">Topics with progress</span>
          <span className="profile-stat-value">
            {stats.topicsTouched}
            <span className="profile-stat-den"> / {stats.topicCount}</span>
          </span>
        </div>
      </div>

      <div className="card" style={{ marginTop: "1.25rem" }}>
        <h3 className="profile-section-title">Session</h3>
        <p className="page-sub" style={{ marginTop: 0, marginBottom: "1rem" }}>
          Sign out on this device. You can sign in again anytime; your checkmarks stay saved.
        </p>
        <button type="button" className="btn btn-ghost profile-logout" onClick={logout}>
          Log out
        </button>
      </div>
    </>
  );
}
