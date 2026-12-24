import { useState } from "react";
import Attendance from "./Attendance.jsx";
import History from "./History.jsx";
import useSaved from "./useSaved.js";
import { START } from "./students.js";

export default function App() {
  const [names, setNames] = useSaved("ple6-names", START);
  const [records, setRecords] = useSaved("ple6-records", {});
  const [tab, setTab] = useState("Attendance");
  return (
    <main>
      <h1>PLE6 attendance</h1>
      <nav>
        {["Attendance", "History"].map((t) => (
          <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>
        ))}
      </nav>
      {tab === "Attendance"
        ? <Attendance names={names} setNames={setNames} records={records} setRecords={setRecords} />
        : <History records={records} />}
    </main>
  );
}
