import { read } from "../data";
import { PageTitle } from "./shared";

export default function Timetable() {
  const rows = read("sc_timetables");
  return (
    <>
      <PageTitle title="Timetable" subtitle="Your weekly class schedule." />
      <section className="panel">
        <div className="panel-head">
          <h3>Monday Schedule</h3>
        </div>
        <div className="schedule-list">
          {rows.map((r) => (
            <div className="schedule-card" key={r.id}>
              <div className="time">{r.time}</div>
              <div>
                <strong>{r.subject}</strong>
                <span>
                  {r.faculty} · {r.room}
                </span>
              </div>
              <b>{r.course}</b>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
