import { ClipboardCheck, UsersRound } from "lucide-react";
import { read } from "../data";
import { PageTitle, StatCard } from "./shared";

export default function Attendance({ user }) {
  const rows = read("sc_attendance");
  const visible =
    user.role === "student"
      ? rows.filter((r) => r.studentId === user.studentId)
      : rows;
  const pct = visible.length
    ? Math.round(
      (visible.filter((r) => r.status === "Present").length /
        visible.length) *
      100,
    )
    : 0;
  return (
    <>
      <PageTitle
        title="Attendance Management"
        subtitle="View and manage attendance records."
      />
      <div className="stats-grid">
        <StatCard
          icon={ClipboardCheck}
          label="Overall Attendance"
          value={`${pct}%`}
          color="blue"
        />
        <StatCard
          icon={UsersRound}
          label="Present"
          value={visible.filter((r) => r.status === "Present").length}
          color="green"
        />
        <StatCard
          icon={UsersRound}
          label="Absent"
          value={visible.filter((r) => r.status === "Absent").length}
          color="orange"
        />
      </div>
      <section className="panel">
        <div className="panel-head">
          <h3>Attendance Records</h3>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((r) => (
                <tr key={r.id}>
                  <td>{r.studentId}</td>
                  <td>{r.subject}</td>
                  <td>{r.date}</td>
                  <td>
                    <b className={`status ${r.status.toLowerCase()}`}>
                      {r.status}
                    </b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
