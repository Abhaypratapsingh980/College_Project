import { useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { BarChart3, Bell, BookOpen, CalendarDays, ChevronDown, CircleUserRound, ClipboardCheck, GraduationCap, UsersRound, WalletCards } from "lucide-react";
import { calculateTotal, money, read } from "../data";        
import StudentDashboard from "./StudentDashboard";     
import { PageTitle, StatCard } from "./shared";        

export default function Dashboard({ user }) {         
  const students = read("sc_students"),        
    faculty = read("sc_faculty"),                   
    admissions = read("sc_admissions"),     
    payments = read("sc_payments");       
  const getPaymentTotal = useCallback(
    (paymentRecords) => calculateTotal(paymentRecords, "paidAmount"),
    [],


  
  );
  const collected = useMemo(
    () => getPaymentTotal(payments),
    [getPaymentTotal, payments],
  );
  if (user.role === "student") return <StudentDashboard user={user} />;
  if (user.role === "faculty")
    return (
      <>
        <PageTitle
          title="Faculty Dashboard"
          subtitle="Manage your teaching activities."
        />
        <div className="stats-grid">
          <StatCard
            icon={UsersRound}
            label="My Students"
            value="128"
            trend="+8 this semester"
            color="blue"
          />
          <StatCard
            icon={ClipboardCheck}
            label="Today's Attendance"
            value="92%"
            color="green"
          />
          <StatCard
            icon={BookOpen}
            label="Assignments"
            value="6"
            trend="3 pending review"
            color="purple"
          />
          <StatCard
            icon={CalendarDays}
            label="Classes Today"
            value="4"
            color="orange"
          />
        </div>
      </>
    );
  if (user.role === "accountant")
    return (
      <>
        <PageTitle
          title="Fee Dashboard"
          subtitle="Monitor payments and balances."
        />
        <div className="stats-grid">
          <StatCard
            icon={WalletCards}
            label="Collected"
            value={money(collected)}
            color="green"
          />
          <StatCard
            icon={UsersRound}
            label="Paid Students"
            value={payments.length}
            color="blue"
          />
          <StatCard
            icon={WalletCards}
            label="Pending"
            value="₹8,00,000"
            color="orange"
          />
          <StatCard
            icon={BarChart3}
            label="Receipts"
            value={payments.length}
            color="purple"
          />
        </div>
      </>
    );
  if (user.role === "parent")
    return (
      <>
        <PageTitle
          title="Parent Dashboard"
          subtitle="Track your child's academic progress."
        />
        <div className="stats-grid">
          <StatCard
            icon={ClipboardCheck}
            label="Attendance"
            value="67%"
            color="blue"
          />
          <StatCard
            icon={GraduationCap}
            label="Average Grade"
            value="A-"
            color="purple"
          />
          <StatCard
            icon={WalletCards}
            label="Fee Balance"
            value="₹25,000"
            color="orange"
          />
          <StatCard icon={Bell} label="Notifications" value="3" color="green" />
        </div>
      </>
    );
  return (
    <>
      <PageTitle
        title="Admin Dashboard"
        subtitle="Here's what's happening across your campus today."
        action={<button className="primary-btn">+ Quick action</button>}
      />
      <div className="stats-grid">
        <StatCard
          icon={UsersRound}
          label="Total Students"
          value={students.length}
          trend="+12 this month"
          color="blue"
        />
        <StatCard
          icon={CircleUserRound}
          label="Faculty Members"
          value={faculty.length}
          trend="+2 this month"
          color="purple"
        />
        <StatCard
          icon={BookOpen}
          label="Applications"
          value={admissions.length}
          trend={`${admissions.filter((a) => a.status === "Pending").length} pending`}
          color="orange"
        />
        <StatCard
          icon={WalletCards}
          label="Fee Collected"
          value={money(collected)}
          trend="78% collected"
          color="green"
        />
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head">
            <h3>Campus Overview</h3>
            <button>
              2026 <ChevronDown />
            </button>
          </div>
          <div className="overview">
            <div>
              <strong>{students.length}</strong>
              <span>Students</span>
            </div>
            <div>
              <strong>{faculty.length}</strong>
              <span>Faculty</span>
            </div>
            <div>
              <strong>{read("sc_departments").length}</strong>
              <span>Departments</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Courses</span>
            </div>
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">
            <h3>Recent Applications</h3>
            <Link to="/admissions">View all</Link>
          </div>
          <div className="activity">
            {admissions.slice(0, 4).map((a) => (
              <div key={a.id}>
                <div className="activity-avatar">{a.name[0]}</div>
                <div>
                  <strong>{a.name}</strong>
                  <span>{a.course} application</span>
                </div>
                <b className={`status ${a.status.toLowerCase()}`}>{a.status}</b>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
