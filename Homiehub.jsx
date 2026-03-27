import { useState, useEffect } from “react”;

const MEMBERS = [“You”, “Homie 1”, “Homie 2”, “Homie 3”];
const DAYS = [“Mon”, “Tue”, “Wed”, “Thu”, “Fri”, “Sat”, “Sun”];
const SLOTS = [“Morning”, “Afternoon”, “Evening”, “Night”];

const STORAGE_KEY = “homies_hub_data”;

const defaultData = {
availability: {},
ideas: [],
logs: [],
queries: [],
memberNames: [“You”, “Homie 1”, “Homie 2”, “Homie 3”],
};

function loadData() {
try {
const raw = localStorage.getItem(STORAGE_KEY);
return raw ? { …defaultData, …JSON.parse(raw) } : defaultData;
} catch {
return defaultData;
}
}

function saveData(data) {
try {
localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
} catch {}
}

const TABS = [
{ id: “availability”, label: “📅 Availability”, short: “Avail” },
{ id: “ideas”, label: “💡 Idea Pool”, short: “Ideas” },
{ id: “logs”, label: “🎬 Content Log”, short: “Logs” },
{ id: “queries”, label: “❓ Tasks & Queries”, short: “Tasks” },
];

export default function HomiesHub() {
const [data, setData] = useState(loadData);
const [tab, setTab] = useState(“availability”);
const [editingNames, setEditingNames] = useState(false);
const [tempNames, setTempNames] = useState(data.memberNames);

useEffect(() => {
saveData(data);
}, [data]);

const update = (key, val) => setData((d) => ({ …d, [key]: val }));

// ── Availability ──────────────────────────────────────────────
function toggleSlot(member, day, slot) {
const key = `${member}__${day}__${slot}`;
const next = { …data.availability };
next[key] = !next[key];
update(“availability”, next);
}

function isSlotFree(member, day, slot) {
return !!data.availability[`${member}__${day}__${slot}`];
}

function getOverlap(day, slot) {
return data.memberNames.filter((m) => isSlotFree(m, day, slot));
}

// ── Ideas ─────────────────────────────────────────────────────
const [newIdea, setNewIdea] = useState({ title: “”, tag: “Reel”, by: data.memberNames[0] });

function addIdea() {
if (!newIdea.title.trim()) return;
update(“ideas”, [
{ id: Date.now(), …newIdea, votes: 0, comments: [], date: new Date().toLocaleDateString() },
…data.ideas,
]);
setNewIdea((n) => ({ …n, title: “” }));
}

function voteIdea(id, delta) {
update(“ideas”, data.ideas.map((i) => i.id === id ? { …i, votes: i.votes + delta } : i));
}

function deleteIdea(id) {
update(“ideas”, data.ideas.filter((i) => i.id !== id));
}

// ── Logs ──────────────────────────────────────────────────────
const [newLog, setNewLog] = useState({ title: “”, platform: “Instagram”, date: “”, views: “” });

function addLog() {
if (!newLog.title.trim()) return;
update(“logs”, [{ id: Date.now(), …newLog }, …data.logs]);
setNewLog({ title: “”, platform: “Instagram”, date: “”, views: “” });
}

function deleteLog(id) {
update(“logs”, data.logs.filter((l) => l.id !== id));
}

// ── Queries ───────────────────────────────────────────────────
const [newQuery, setNewQuery] = useState({ text: “”, by: data.memberNames[0], priority: “Normal” });

function addQuery() {
if (!newQuery.text.trim()) return;
update(“queries”, [
{ id: Date.now(), …newQuery, done: false, date: new Date().toLocaleDateString() },
…data.queries,
]);
setNewQuery((q) => ({ …q, text: “” }));
}

function toggleQuery(id) {
update(“queries”, data.queries.map((q) => q.id === id ? { …q, done: !q.done } : q));
}

function deleteQuery(id) {
update(“queries”, data.queries.filter((q) => q.id !== id));
}

// ── Save names ────────────────────────────────────────────────
function saveNames() {
setData((d) => ({ …d, memberNames: tempNames }));
setEditingNames(false);
}

const tagColors = {
Reel: “#ff6b6b”, Collab: “#4ecdc4”, Solo: “#ffe66d”, Trending: “#a8e6cf”, Tutorial: “#c3b1e1”,
};
const priorityColors = { High: “#ff6b6b”, Normal: “#4ecdc4”, Low: “#888” };
const platformIcons = { Instagram: “📸”, YouTube: “▶️”, TikTok: “🎵”, Twitter: “🐦”, Other: “🌐” };

return (
<div style={{
minHeight: “100vh”, background: “#0d0d0d”, color: “#f0ece4”,
fontFamily: “‘DM Mono’, ‘Courier New’, monospace”, padding: “0 0 80px”,
}}>
{/* Google font */}
<style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap'); * { box-sizing: border-box; } ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #111; } ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; } input, select, textarea { background: #1a1a1a; border: 1px solid #2a2a2a; color: #f0ece4; border-radius: 6px; padding: 8px 12px; font-family: inherit; font-size: 13px; outline: none; } input:focus, select:focus, textarea:focus { border-color: #ff6b6b; } button { cursor: pointer; font-family: inherit; } .tag { display:inline-block; padding:2px 8px; border-radius:20px; font-size:11px; font-weight:500; } .card { background:#111; border:1px solid #1e1e1e; border-radius:12px; padding:16px; margin-bottom:10px; } .card:hover { border-color:#2a2a2a; } @keyframes fadeIn { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} } .fade { animation: fadeIn 0.2s ease; } .overlap-badge { background:#ff6b6b22; border:1px solid #ff6b6b44; color:#ff6b6b; border-radius:20px; padding:2px 8px; font-size:10px; display:inline-block; }`}</style>

```
  {/* Header */}
  <div style={{ background: "#111", borderBottom: "1px solid #1e1e1e", padding: "16px 20px" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "22px", fontWeight: 800, letterSpacing: "-0.5px" }}>
          🎥 HOMIES HUB
        </div>
        <div style={{ fontSize: "11px", color: "#555", marginTop: 2 }}>squad content collab</div>
      </div>
      <button onClick={() => { setTempNames(data.memberNames); setEditingNames(true); }}
        style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", color: "#888", borderRadius: 8, padding: "6px 12px", fontSize: 12 }}>
        ✏️ Names
      </button>
    </div>

    {/* Member pills */}
    <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap" }}>
      {data.memberNames.map((m, i) => (
        <div key={i} style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 20, padding: "4px 12px", fontSize: 12 }}>
          {["🟣","🟡","🔵","🟢"][i]} {m}
        </div>
      ))}
    </div>
  </div>

  {/* Edit names modal */}
  {editingNames && (
    <div style={{ position: "fixed", inset: 0, background: "#000a", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#111", border: "1px solid #2a2a2a", borderRadius: 16, padding: 24, width: 300 }}>
        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Edit Member Names</div>
        {tempNames.map((n, i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 11, color: "#555", marginBottom: 4 }}>{["🟣","🟡","🔵","🟢"][i]} Member {i+1}</div>
            <input value={n} onChange={e => setTempNames(t => t.map((x,j) => j===i ? e.target.value : x))}
              style={{ width: "100%" }} />
          </div>
        ))}
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button onClick={saveNames} style={{ flex: 1, background: "#ff6b6b", border: "none", color: "#fff", borderRadius: 8, padding: "10px", fontSize: 13 }}>Save</button>
          <button onClick={() => setEditingNames(false)} style={{ flex: 1, background: "#1a1a1a", border: "1px solid #2a2a2a", color: "#888", borderRadius: 8, padding: "10px", fontSize: 13 }}>Cancel</button>
        </div>
      </div>
    </div>
  )}

  {/* Tabs */}
  <div style={{ display: "flex", gap: 4, padding: "12px 16px", background: "#0d0d0d", position: "sticky", top: 0, zIndex: 10, borderBottom: "1px solid #1a1a1a" }}>
    {TABS.map(t => (
      <button key={t.id} onClick={() => setTab(t.id)} style={{
        flex: 1, padding: "8px 4px", border: "1px solid", borderRadius: 8, fontSize: "11px", fontFamily: "inherit", fontWeight: 500,
        background: tab === t.id ? "#ff6b6b" : "#111",
        borderColor: tab === t.id ? "#ff6b6b" : "#2a2a2a",
        color: tab === t.id ? "#fff" : "#666",
      }}>{t.short}</button>
    ))}
  </div>

  <div style={{ padding: "16px" }} className="fade">

    {/* ── AVAILABILITY ── */}
    {tab === "availability" && (
      <div>
        <div style={{ fontSize: 11, color: "#555", marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>Weekly Free Slots — tap to mark free</div>

        {/* Overlap summary */}
        {DAYS.map(day => (
          SLOTS.map(slot => {
            const overlap = getOverlap(day, slot);
            if (overlap.length >= 2) return (
              <div key={`${day}-${slot}`} style={{ background: "#ff6b6b11", border: "1px solid #ff6b6b33", borderRadius: 8, padding: "8px 12px", marginBottom: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12 }}>🔥 {day} {slot}</span>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap", justifyContent: "flex-end" }}>
                  {overlap.map(m => <span key={m} className="overlap-badge">{m}</span>)}
                </div>
              </div>
            );
            return null;
          })
        ))}

        <div style={{ fontSize: 11, color: "#333", margin: "12px 0 8px", textTransform: "uppercase", letterSpacing: 1 }}>🔥 = overlapping free slots</div>

        {data.memberNames.map((member, mi) => (
          <div key={member} className="card" style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 10 }}>
              {["🟣","🟡","🔵","🟢"][mi]} {member}
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 360 }}>
                <thead>
                  <tr>
                    <td style={{ fontSize: 10, color: "#444", padding: "4px 6px" }}></td>
                    {DAYS.map(d => <td key={d} style={{ fontSize: 10, color: "#555", padding: "4px 6px", textAlign: "center" }}>{d}</td>)}
                  </tr>
                </thead>
                <tbody>
                  {SLOTS.map(slot => (
                    <tr key={slot}>
                      <td style={{ fontSize: 10, color: "#444", padding: "4px 6px", whiteSpace: "nowrap" }}>{slot}</td>
                      {DAYS.map(day => {
                        const free = isSlotFree(member, day, slot);
                        return (
                          <td key={day} style={{ padding: "3px" }}>
                            <button onClick={() => toggleSlot(member, day, slot)} style={{
                              width: "100%", height: 28, border: "1px solid", borderRadius: 6,
                              background: free ? "#ff6b6b" : "#1a1a1a",
                              borderColor: free ? "#ff6b6b" : "#2a2a2a",
                              color: free ? "#fff" : "#333", fontSize: 10,
                            }}>{free ? "✓" : ""}</button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    )}

    {/* ── IDEAS ── */}
    {tab === "ideas" && (
      <div>
        <div className="card">
          <div style={{ fontSize: 11, color: "#555", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Drop an idea</div>
          <input placeholder="Idea title..." value={newIdea.title} onChange={e => setNewIdea(n => ({ ...n, title: e.target.value }))}
            style={{ width: "100%", marginBottom: 8 }} onKeyDown={e => e.key === "Enter" && addIdea()} />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <select value={newIdea.tag} onChange={e => setNewIdea(n => ({ ...n, tag: e.target.value }))} style={{ flex: 1, minWidth: 100 }}>
              {["Reel", "Collab", "Solo", "Trending", "Tutorial"].map(t => <option key={t}>{t}</option>)}
            </select>
            <select value={newIdea.by} onChange={e => setNewIdea(n => ({ ...n, by: e.target.value }))} style={{ flex: 1, minWidth: 100 }}>
              {data.memberNames.map(m => <option key={m}>{m}</option>)}
            </select>
            <button onClick={addIdea} style={{ background: "#ff6b6b", border: "none", color: "#fff", borderRadius: 8, padding: "8px 16px", fontSize: 13 }}>+ Add</button>
          </div>
        </div>

        {data.ideas.length === 0 && <div style={{ color: "#333", textAlign: "center", padding: 32, fontSize: 13 }}>No ideas yet. Drop one ☝️</div>}

        {[...data.ideas].sort((a, b) => b.votes - a.votes).map(idea => (
          <div key={idea.id} className="card fade" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 36 }}>
              <button onClick={() => voteIdea(idea.id, 1)} style={{ background: "none", border: "none", color: "#ff6b6b", fontSize: 16, padding: 0 }}>▲</button>
              <div style={{ fontSize: 14, fontWeight: 500, color: idea.votes > 0 ? "#ff6b6b" : idea.votes < 0 ? "#555" : "#888" }}>{idea.votes}</div>
              <button onClick={() => voteIdea(idea.id, -1)} style={{ background: "none", border: "none", color: "#444", fontSize: 16, padding: 0 }}>▼</button>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, marginBottom: 4, fontWeight: 500 }}>{idea.title}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                <span className="tag" style={{ background: tagColors[idea.tag] + "22", color: tagColors[idea.tag], border: `1px solid ${tagColors[idea.tag]}44` }}>{idea.tag}</span>
                <span style={{ fontSize: 11, color: "#444" }}>by {idea.by}</span>
                <span style={{ fontSize: 11, color: "#333" }}>{idea.date}</span>
              </div>
            </div>
            <button onClick={() => deleteIdea(idea.id)} style={{ background: "none", border: "none", color: "#333", fontSize: 16, padding: 4 }}>✕</button>
          </div>
        ))}
      </div>
    )}

    {/* ── LOGS ── */}
    {tab === "logs" && (
      <div>
        <div className="card">
          <div style={{ fontSize: 11, color: "#555", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Log a posted video</div>
          <input placeholder="Video title..." value={newLog.title} onChange={e => setNewLog(n => ({ ...n, title: e.target.value }))}
            style={{ width: "100%", marginBottom: 8 }} />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
            <select value={newLog.platform} onChange={e => setNewLog(n => ({ ...n, platform: e.target.value }))} style={{ flex: 1, minWidth: 120 }}>
              {["Instagram", "YouTube", "TikTok", "Twitter", "Other"].map(p => <option key={p}>{p}</option>)}
            </select>
            <input type="date" value={newLog.date} onChange={e => setNewLog(n => ({ ...n, date: e.target.value }))} style={{ flex: 1, minWidth: 120 }} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <input placeholder="Views/Likes (optional)" value={newLog.views} onChange={e => setNewLog(n => ({ ...n, views: e.target.value }))} style={{ flex: 1 }} />
            <button onClick={addLog} style={{ background: "#ff6b6b", border: "none", color: "#fff", borderRadius: 8, padding: "8px 16px", fontSize: 13 }}>+ Log</button>
          </div>
        </div>

        {data.logs.length === 0 && <div style={{ color: "#333", textAlign: "center", padding: 32, fontSize: 13 }}>No videos logged yet 🎬</div>}

        {data.logs.map(log => (
          <div key={log.id} className="card fade" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontSize: 28 }}>{platformIcons[log.platform] || "🌐"}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>{log.title}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                <span className="tag" style={{ background: "#ffffff0a", border: "1px solid #2a2a2a", color: "#888" }}>{log.platform}</span>
                {log.date && <span style={{ fontSize: 11, color: "#444" }}>{log.date}</span>}
                {log.views && <span style={{ fontSize: 11, color: "#4ecdc4" }}>👁 {log.views}</span>}
              </div>
            </div>
            <button onClick={() => deleteLog(log.id)} style={{ background: "none", border: "none", color: "#333", fontSize: 16, padding: 4 }}>✕</button>
          </div>
        ))}
      </div>
    )}

    {/* ── QUERIES ── */}
    {tab === "queries" && (
      <div>
        <div className="card">
          <div style={{ fontSize: 11, color: "#555", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Raise a task or question</div>
          <textarea placeholder="What needs to be done or asked?" value={newQuery.text} onChange={e => setNewQuery(n => ({ ...n, text: e.target.value }))}
            style={{ width: "100%", minHeight: 72, resize: "vertical", marginBottom: 8 }} />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <select value={newQuery.by} onChange={e => setNewQuery(n => ({ ...n, by: e.target.value }))} style={{ flex: 1, minWidth: 100 }}>
              {data.memberNames.map(m => <option key={m}>{m}</option>)}
            </select>
            <select value={newQuery.priority} onChange={e => setNewQuery(n => ({ ...n, priority: e.target.value }))} style={{ flex: 1, minWidth: 100 }}>
              {["High", "Normal", "Low"].map(p => <option key={p}>{p}</option>)}
            </select>
            <button onClick={addQuery} style={{ background: "#ff6b6b", border: "none", color: "#fff", borderRadius: 8, padding: "8px 16px", fontSize: 13 }}>+ Add</button>
          </div>
        </div>

        {data.queries.length === 0 && <div style={{ color: "#333", textAlign: "center", padding: 32, fontSize: 13 }}>All clear! No tasks yet ✅</div>}

        {data.queries.filter(q => !q.done).map(q => (
          <div key={q.id} className="card fade" style={{ display: "flex", gap: 12, alignItems: "flex-start", opacity: q.done ? 0.4 : 1 }}>
            <button onClick={() => toggleQuery(q.id)} style={{
              width: 22, height: 22, borderRadius: 6, border: "2px solid #ff6b6b",
              background: "none", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2,
            }}></button>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, marginBottom: 4 }}>{q.text}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                <span className="tag" style={{ background: priorityColors[q.priority] + "22", color: priorityColors[q.priority], border: `1px solid ${priorityColors[q.priority]}44` }}>{q.priority}</span>
                <span style={{ fontSize: 11, color: "#444" }}>by {q.by}</span>
                <span style={{ fontSize: 11, color: "#333" }}>{q.date}</span>
              </div>
            </div>
            <button onClick={() => deleteQuery(q.id)} style={{ background: "none", border: "none", color: "#333", fontSize: 16, padding: 4 }}>✕</button>
          </div>
        ))}

        {data.queries.some(q => q.done) && (
          <>
            <div style={{ fontSize: 11, color: "#333", margin: "16px 0 8px", textTransform: "uppercase", letterSpacing: 1 }}>✅ Done</div>
            {data.queries.filter(q => q.done).map(q => (
              <div key={q.id} className="card" style={{ display: "flex", gap: 12, alignItems: "flex-start", opacity: 0.35 }}>
                <button onClick={() => toggleQuery(q.id)} style={{
                  width: 22, height: 22, borderRadius: 6, border: "2px solid #ff6b6b", background: "#ff6b6b",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2, color: "#fff", fontSize: 12,
                }}>✓</button>
                <div style={{ flex: 1, fontSize: 13, textDecoration: "line-through", color: "#444" }}>{q.text}</div>
                <button onClick={() => deleteQuery(q.id)} style={{ background: "none", border: "none", color: "#2a2a2a", fontSize: 16, padding: 4 }}>✕</button>
              </div>
            ))}
          </>
        )}
      </div>
    )}
  </div>
</div>
```

);
}
