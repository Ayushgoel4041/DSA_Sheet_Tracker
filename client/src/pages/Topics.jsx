import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useSheetChapters } from "../hooks/useSheetChapters.js";

export default function Topics() {
  const { user, toggleProblem, completedProblems } = useAuth();
  const { chapters, loadErr } = useSheetChapters();
  const [expanded, setExpanded] = useState(() => new Set());
  const seededExpand = useRef(false);

  useEffect(() => {
    if (!seededExpand.current && chapters[0]?._id) {
      seededExpand.current = true;
      setExpanded(new Set([String(chapters[0]._id)]));
    }
  }, [chapters]);

  const totalProblems = useMemo(
    () => chapters.reduce((n, ch) => n + (ch.problems?.length || 0), 0),
    [chapters]
  );

  const doneCount = useMemo(() => {
    let n = 0;
    for (const ch of chapters) {
      for (const p of ch.problems || []) {
        if (completedProblems.has(String(p._id))) n++;
      }
    }
    return n;
  }, [chapters, completedProblems]);

  const pct = totalProblems === 0 ? 0 : Math.round((doneCount / totalProblems) * 100);

  function toggleChapter(id) {
    const key = String(id);
    const next = new Set(expanded);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setExpanded(next);
  }

  async function onToggleProblem(id) {
    try {
      await toggleProblem(id);
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <>
      <header className="page-header">
        <div>
          <h1 className="page-title">Topics &amp; problems</h1>
          <p className="page-sub">
            Browse by chapter. Check off items as you finish — progress syncs to your account.
          </p>
          <p className="page-sub" style={{ marginTop: "0.35rem" }}>
            <span className="sr-only">Signed in as </span>
            <strong style={{ color: "var(--text)" }}>{user?.email}</strong>
          </p>
        </div>
      </header>

      <div className="card page-highlight" style={{ marginBottom: "1.25rem", padding: "1.25rem 1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Overall progress</span>
            <div style={{ fontSize: "clamp(1.1rem, 4vw, 1.35rem)", fontWeight: 700, marginTop: "0.15rem" }}>
              {doneCount} / {totalProblems} solved
              <span style={{ color: "var(--muted)", fontWeight: 500, marginLeft: "0.35rem", fontSize: "0.95rem" }}>
                ({pct}%)
              </span>
            </div>
          </div>
        </div>
        <div className="progress-bar-wrap">
          <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {loadErr ? <div className="error-text">{loadErr}</div> : null}

      <div className="topics-stack">
        {chapters.map((ch) => {
          const open = expanded.has(String(ch._id));
          const subDone = (ch.problems || []).filter((p) => completedProblems.has(String(p._id))).length;
          const subTot = ch.problems?.length || 0;

          return (
            <article key={ch._id} className="card topic-card" style={{ padding: 0, overflow: "hidden" }}>
              <button
                type="button"
                className="topic-toggle"
                onClick={() => toggleChapter(ch._id)}
                aria-expanded={open}
              >
                <span className="topic-chevron" aria-hidden>
                  {open ? "▼" : "▶"}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="chapter-head" style={{ marginBottom: 0 }}>
                    <h2 className="topic-title">{ch.title}</h2>
                    <span className="topic-meta">
                      {subDone}/{subTot} done
                    </span>
                  </div>
                  {ch.summary ? <p className="topic-summary">{ch.summary}</p> : null}
                </div>
              </button>

              {open ? (
                <div className="topic-body">
                  <div className="problem-grid">
                    {(ch.problems || []).map((p) => {
                      const done = completedProblems.has(String(p._id));
                      const practiceHref = p.leetcodeUrl || p.codeforcesUrl;

                      return (
                        <div key={p._id} className="problem-row">
                          <label className="check-wrap">
                            <input
                              type="checkbox"
                              checked={done}
                              onChange={() => onToggleProblem(p._id)}
                              aria-label={`Mark ${p.title} as ${done ? "incomplete" : "complete"}`}
                            />
                          </label>
                          <div className="problem-main">
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", alignItems: "center" }}>
                              <strong className="problem-title">{p.title}</strong>
                              <span className={`level-badge level-${p.level}`}>{p.level}</span>
                            </div>
                            {p.subtopic ? <div className="problem-subtopic">{p.subtopic}</div> : null}
                          </div>
                          <div className="link-row-wrap link-row">
                            {p.youtubeUrl ? (
                              <a href={p.youtubeUrl} target="_blank" rel="noreferrer noopener" className="link-chip">
                                YouTube
                              </a>
                            ) : null}
                            {p.leetcodeUrl ? (
                              <a href={p.leetcodeUrl} target="_blank" rel="noreferrer noopener" className="link-chip">
                                LeetCode
                              </a>
                            ) : null}
                            {p.codeforcesUrl ? (
                              <a href={p.codeforcesUrl} target="_blank" rel="noreferrer noopener" className="link-chip">
                                Codeforces
                              </a>
                            ) : null}
                            {p.articleUrl ? (
                              <a href={p.articleUrl} target="_blank" rel="noreferrer noopener" className="link-chip">
                                Article
                              </a>
                            ) : null}
                            {!practiceHref && !p.youtubeUrl && !p.articleUrl ? (
                              <span style={{ color: "var(--muted)", fontSize: "0.82rem" }}>—</span>
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </>
  );
}
