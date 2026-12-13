import { Link, useLocation } from "react-router-dom";
import {
  BarChart3, Bell, BookOpen, CalendarDays, CircleUserRound, ClipboardCheck, GraduationCap, LayoutDashboard,
  LogOut,
  UserRound,
  UsersRound,
  WalletCards,
  X,
} from "lucide-react";
import collegeLogo from "./assets/clg.png";

export const navByRole = {
  admin: [
    ["Dashboard", "/dashboard", LayoutDashboard],
    ["Admissions", "/admissions", BookOpen],
    ["Students", "/students", UsersRound],
    ["Faculty", "/faculty", CircleUserRound],
    ["Attendance", "/attendance", ClipboardCheck],
    ["Fees", "/fees", WalletCards],
    ["Examinations", "/examinations", GraduationCap],
    ["Timetable", "/timetable", CalendarDays],
    ["Assignments", "/assignments", ClipboardCheck],
    ["Notifications", "/notifications", Bell],
    ["Reports", "/reports", BarChart3],
  ],
  faculty: [
    ["Dashboard", "/dashboard", LayoutDashboard],
    ["My Classes", "/faculty/classes", UsersRound],
    ["Attendance", "/attendance", ClipboardCheck],
    ["Assignments", "/assignments", ClipboardCheck],
    ["Examinations", "/examinations", GraduationCap],
    ["Timetable", "/timetable", CalendarDays],
  ],
  student: [
    ["Dashboard", "/dashboard", LayoutDashboard],
    ["My Profile", "/profile", UserRound],
    ["Attendance", "/attendance", ClipboardCheck],
    ["Fees", "/fees", WalletCards],
    ["Results", "/results", GraduationCap],
    ["Assignments", "/assignments", ClipboardCheck],
    ["Timetable", "/timetable", CalendarDays],
    ["Notifications", "/notifications", Bell],
  ],
  accountant: [
    ["Dashboard", "/dashboard", LayoutDashboard],
    ["Fee Collection", "/fees", WalletCards],
    ["Payments", "/payments", WalletCards],
    ["Reports", "/reports", BarChart3],
  ],
  parent: [
    ["Dashboard", "/dashboard", LayoutDashboard],
    ["Attendance", "/parent/attendance", ClipboardCheck],
    ["Results", "/parent/results", GraduationCap],
    ["Fee Status", "/parent/fees", WalletCards],
  ],
};

export default function Sidebar({ user, logout, open, onClose }) {
  const location = useLocation();
  const nav = navByRole[user.role] || [];

  return (
    <>
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="side-brand">
          <span className="brand-mark small">
            <img src={collegeLogo} alt="Bareilly College logo" />
          </span>
          <span>Smart Campus</span>
          <button className="icon-btn mobile-only" onClick={onClose}>
            <X />
          </button>
        </div>
        <nav>
          {nav.map(([label, path, Icon]) => (
            <Link
              key={path}
              to={path}
              className={location.pathname === path ? "active" : ""}
              onClick={onClose}
            >
              <Icon />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <button className="side-logout" onClick={logout}>
          <LogOut />
          <span>Logout</span>
        </button>
      </aside>
      {open && <div className="overlay" onClick={onClose} />}
    </>
  );
}
