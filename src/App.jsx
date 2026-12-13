import { Navigate, Route, Routes } from "react-router-dom";
import { init } from "./data";
import useSession from "./useSession";
import Admissions from "./components/Admissions";
import Assignments from "./components/Assignments";
import Attendance from "./components/Attendance";
import Dashboard from "./components/Dashboard";
import Examinations from "./components/Examinations";
import Faculty from "./components/Faculty";
import Fees from "./components/Fees";
import Layout from "./components/Layout";
import Login from "./components/Login";
import Notifications from "./components/Notifications";
import Reports from "./components/Reports";
import Results from "./components/Results";
import Students from "./components/Students";
import Timetable from "./components/Timetable";
import { Guard, PageTitle } from "./components/shared";



export default function App() {
  init();
  const session = useSession();
  const user = session.user;
  if (!user)
    return (
      <Routes>
        <Route
          path="/admission-portal"
          element={<Admissions applicantOnly />}
        />
        <Route path="/login" element={<Login onLogin={session.login} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  return (
    <Layout user={user} logout={session.logout}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard user={user} />} />
        <Route
          path="/admission-portal"
          element={<Admissions applicantOnly />}
        />
        <Route
          path="/admissions"
          element={
            <Guard user={user} roles={["admin"]}>
              <Admissions />
            </Guard>
          }
        />
        <Route
          path="/students"
          element={
            <Guard user={user} roles={["admin"]}>
              <Students />
            </Guard>
          }
        />
        <Route
          path="/faculty"
          element={
            <Guard user={user} roles={["admin"]}>
              <Faculty />
            </Guard>
          }
        />
        <Route path="/faculty/classes" element={<Faculty />} />
        <Route path="/attendance" element={<Attendance user={user} />} />
        <Route
          path="/parent/attendance"
          element={
            <Attendance
              user={{ ...user, role: "student", studentId: "STU001" }}
            />
          }
        />
        <Route path="/fees" element={<Fees user={user} />} />
        <Route
          path="/parent/fees"
          element={
            <Fees user={{ ...user, role: "student", studentId: "STU001" }} />
          }
        />
        <Route path="/payments" element={<Fees user={user} />} />
        <Route path="/examinations" element={<Examinations />} />
        <Route path="/results" element={<Results user={user} />} />
        <Route
          path="/parent/results"
          element={<Results user={{ ...user, studentId: "STU001" }} />}
        />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/assignments" element={<Assignments user={user} />} />
        <Route path="/notifications" element={<Notifications user={user} />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/profile" element={<Students />} />
        <Route
          path="*"
          element={<PageTitle title="404" subtitle="Page not found." />}
        />
      </Routes>
    </Layout>
  );
}
