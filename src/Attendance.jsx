import { useState } from "react";
import { TEACHER } from "./students.js";
import { today } from "./date.js";

const two = (n) => String(n).padStart(2, "0");

export default function Attendance({ names, setNames, records, setRecords }) {
  const [date, setDate] = useState(today);
  const [shift, setShift] = useState("Evening");
  const [newName, setNewName] = useState("");
  const [status, setStatus] = useState("");
  const key = `${date}|${shift}`;
  const marks = records[key] || {};

  const mark = (name, change) => {
    setStatus("");
    setRecords({ ...records, [key]: { ...marks, [name]: { r: "", ...marks[name], ...change } } });
  };
  const list = (s) => names.filter((n) => marks[n]?.s === s);
  const lines = (s) => list(s).map((n, i) => `${i + 1}. ${n}: ${marks[n].r.trim() || (s === "A" ? "no response" : "")}`);  const [y = "", m = "", d = ""] = date.split("-");
  const message = [
    "Dear CP/HT,", `Level: PLE6 (${d}/${m}/${y.slice(2)}) ${shift}`, `Teacher : ${TEACHER}`, "",
    `Total Students : ${names.length}`, `Absence : ${two(list("A").length)}`, ...lines("A"), "",
    `Permission: ${two(list("L").length)}`, ...lines("L"), "Thanks!",
  ].join("\n");
  
  const missing = names.filter((n) => marks[n]?.s === "L" && !marks[n].r.trim()).length;
  
  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setStatus("Copied"); }
    catch { setStatus("Select the text and copy it"); }
  };
  const add = () => {
    const n = newName.trim();
    if (n && !names.includes(n)) { setNames([...names, n]); setNewName(""); }
  };
  const remove = (name) => {
    if (window.confirm(`Remove ${name} from the class list?`)) setNames(names.filter((n) => n !== name));
  };

  return (
    <div className="columns">
      <section>
        <div className="bar">
          <input type="date" value={date} aria-label="Class date" onChange={(e) => e.target.value && setDate(e.target.value)} />
          <select value={shift} aria-label="Shift" onChange={(e) => setShift(e.target.value)}>
            <option>Evening</option><option>Morning</option><option>Afternoon</option>
          </select>
        </div>
        <ol>
          {names.map((name, i) => {
            const s = marks[name]?.s || "P";
            return (
              <li key={name}>
                <div className="row">
                  <b>{i + 1}. {name}</b>
                  {[["P", "Present"], ["A", "Absent"], ["L", "Permission"]].map(([v, label]) => (
                    <button key={v} className={v} aria-pressed={s === v} onClick={() => mark(name, { s: v })}>{label}</button>
                  ))}
                  <button aria-label={`Remove ${name}`} onClick={() => remove(name)}>✕</button>
                </div>
                {s !== "P" && (
                  <input className="reason" placeholder={s === "A" ? "no response" : "Reason"} value={marks[name].r} onChange={(e) => mark(name, { r: e.target.value })} />
                )}
              </li>
            );
          })}
        </ol>
        <div className="bar">
          <input placeholder="New student name" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <button onClick={add}>Add student</button>
        </div>
      </section>
      <aside>
        <textarea readOnly value={message} aria-label="Message for the group" />
        {missing > 0 && <p className="warn">Reasons still missing: {missing}</p>}
        <button className="copy" onClick={copy}>Copy message</button>
        <p role="status">{status}</p>
      </aside>
    </div>
  );
}
