import { useMemo } from "react";
import { Link } from "react-router-dom";
import { BookOpen, CalendarDays, ClipboardCheck, GraduationCap, WalletCards } from "lucide-react";
import { calculateTotal, money, read } from "../data";
import { PageTitle, StatCard } from "./shared";

export default function StudentDashboard({ user }) {
  const attendance = read("sc_attendance").filter(
    (a) => a.studentId === user.studentId,
  );
  const present = attendance.filter((a) => a.status === "Present").length;
  const pct = attendance.length
    ? Math.round((present / attendance.length) * 100)
    : 0;
  const studentPayments = read("sc_payments").filter(
    (p) => p.studentId === user.studentId,
  );
  const paid = useMemo(
    () => calculateTotal(studentPayments, "paidAmount"),
    [studentPayments],
  );
  return (
    <>
      <PageTitle
        title={`Good morning, ${user.name.split(" ")[0]}!`}
        subtitle="Here is your academic overview."
      />
      <div className="stats-grid">
        <StatCard
          icon={ClipboardCheck}
          label="Attendance"
          value={`${pct}%`}
          trend="Overall attendance"
          color="blue"
        />
        <StatCard
          icon={WalletCards}
          label="Fees Paid"
          value={money(paid)}
          trend="On track"
          color="green"
        />
        <StatCard
          icon={GraduationCap}
          label="Current GPA"
          value="8.6"
          trend="Top 15%"
          color="purple"
        />
        <StatCard
          icon={CalendarDays}
          label="Classes Today"
          value="4"
          trend="Next: React.js"
          color="orange"
        />
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head">
            <h3>Today's Schedule</h3>
          </div>
          {read("sc_timetables").map((t) => (
            <div className="schedule" key={t.id}>
              <b>{t.time}</b>
              <div>
                <strong>{t.subject}</strong>
                <span>
                  {t.room} · {t.faculty}
                </span>
              </div>
            </div>
          ))}
        </section>
        <section className="panel">
          <div className="panel-head">
            <h3>Assignments</h3>
            <Link to="/assignments">View all</Link>
          </div>
          <div className="activity">
            {read("sc_assignments").map((a) => (
              <div key={a.id}>
                <div className="activity-avatar">
                  <BookOpen />
                </div>
                <div>
                  <strong>{a.title}</strong>
                  <span>Due {a.dueDate}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
