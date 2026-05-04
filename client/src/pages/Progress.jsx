import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useSheetChapters } from "../hooks/useSheetChapters.js";

export default function Progress() {
  const { completedProblems } = useAuth();
  const { chapters, loadErr } = useSheetChapters();

  const totals = useMemo(() => {
    let total = 0;
    let done = 0;
    for (const ch of chapters) {
      const probs = ch.problems || [];
      total += probs.length;
      for (const p of probs) {
        if (completedProblems.has(String(p._id))) done++;
      }
    }
    return { total, done };
  }, [chapters, completedProblems]);

  const overallPct = totals.total === 0 ? 0 : Math.round((totals.done / totals.total) * 100);

  const byChapter = useMemo(() => {
    return chapters.map((ch) => {
      const probs = ch.problems || [];
      const total = probs.length;
      const done = probs.filter((p) => completedProblems.has(String(p._id))).length;
      const pct = total === 0 ? 0 : Math.round((done / total) * 100);
      return { chapter: ch, total, done, pct };
    });
  }, [chapters, completedProblems]);

  return (
    <>
      <header className="page-header">
        <div>
          <h1 className="page-title">Progress by topic</h1>
          <p className="page-sub">
            See how far you&apos;ve advanced in each chapter. Details match the checklist on{" "}
            <Link to="/topics">Topics</Link>.
          </p>
        </div>
      </header>

      {loadErr ? <div className="error-text">{loadErr}</div> : null}

      <div className="card page-highlight" style={{ marginBottom: "1.5rem", padding: "1.25rem 1.5rem" }}>
        <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>All topics combined</span>
        <div style={{ fontSize: "clamp(1.2rem, 5vw, 1.75rem)", fontWeight: 700, marginTop: "0.25rem" }}>
          {totals.done} / {totals.total} problems completed
          <span style={{ color: "var(--muted)", fontWeight: 500, marginLeft: "0.35rem", fontSize: "1rem" }}>
            ({overallPct}%)
          </span>
        </div>
        <div className="progress-bar-wrap" style={{ marginTop: "0.75rem" }}>
          <div className="progress-bar-fill" style={{ width: `${overallPct}%` }} />
        </div>
      </div>

      <ul className="progress-topic-list" role="list">
        {byChapter.map(({ chapter, total, done, pct }) => (
          <li key={chapter._id} className="card progress-topic-card">
            <div className="progress-topic-top">
              <h2 className="progress-topic-title">{chapter.title}</h2>
              <span className="progress-topic-count">
                {done}/{total}
              </span>
            </div>
            {chapter.summary ? <p className="topic-summary" style={{ margin: "0.25rem 0 0.75rem" }}>{chapter.summary}</p> : null}
            <div className="progress-bar-wrap">
              <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <p className="progress-topic-pct" aria-live="polite">
              {pct}% of this topic
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
