import { useState } from "react";
import { today, show } from "./date.js";

export default function History({ records }) {
  const [from, setFrom] = useState(() => today().slice(0, 8) + "01");
  const [to, setTo] = useState(today);
  const [search, setSearch] = useState("");

  const students = {};
  Object.keys(records).sort().forEach((key) => {
    const [date, shift] = key.split("|");
    if (date < from || date > to) return;
    Object.entries(records[key]).forEach(([name, { s, r }]) => {
      if (s === "P") return;
      students[name] ||= { A: 0, L: 0, days: [] };
      students[name][s]++;
      students[name].days.push({ key, text: `${show(date)} ${shift}: ${s === "A" ? "Absent" : "Permission"}${r || s === "A" ? `, ${r || "no response"}` : ""}` });
    });
  });
  const rows = Object.entries(students)
    .filter(([name]) => name.toLowerCase().includes(search.toLowerCase()))
    .sort(([, a], [, b]) => b.A - a.A || b.L - a.L);

  return (
    <section>
      <div className="bar">
        <label>From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label>To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
        <input placeholder="Search a name" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {rows.length === 0 ? <p>No absences or permissions match these dates and name.</p> : (
        <ol>
          {rows.map(([name, info]) => (
            <li key={name}>
              <details>
                <summary><b>{name}</b>: <span className="red">absent {info.A}</span>, permission {info.L}</summary>
                {info.days.map((day) => <p key={day.key}>{day.text}</p>)}
              </details>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
