//try it

import { Fragment, useState } from "react";
import { read, write } from "../data";
import { PageTitle } from "./shared";



const nextId = (rows, prefix) => {
  const largestId = rows.reduce((largest, row) => {
    const match = new RegExp(`^${prefix}(\\d+)$`).exec(row.id);
    return match ? Math.max(largest, Number(match[1])) : largest;
  }, 0);
  return `${prefix}${String(largestId + 1).padStart(3, "0")}`;
};

const ensureStudentRecord = (application, students) => {
  const existingStudent = students.find(
    (student) =>
      student.id === application.studentId ||
      (student.email && 
        application.email &&
        student.email.toLowerCase() === application.email.toLowerCase()),
  );
  const studentId =     
    existingStudent?.id || application.studentId || nextId(students, "STU");

  if (existingStudent) {
    return { students, studentId, created: false };
  }

  return {
    students: [
      ...students,
      {
        id: studentId,
        name: application.name,
        email: application.email,
        phone: application.phone,
        courseId: application.course,
        department: application.department || "General",
        semester: application.semester || 1,
        status: "Active",
      },
    ],
    studentId,
    created: true,
  };
};

export default function Admissions({ applicantOnly = false }) {
  const [rows, setRows] = useState(() => {
    const applications = read("sc_admissions");
    if (applicantOnly) return applications;

    let students = read("sc_students");
    let applicationsChanged = false;
    let studentsChanged = false;
    const nextApplications = applications.map((application) => {
      if (application.status !== "Approved") return application;
      const result = ensureStudentRecord(application, students);
      students = result.students;
      studentsChanged ||= result.created;
      if (application.studentId === result.studentId) return application;
      applicationsChanged = true;
      return { ...application, studentId: result.studentId };
    });

    if (studentsChanged) write("sc_students", students);
    if (applicationsChanged) write("sc_admissions", nextApplications);
    return nextApplications;
  });
  const [showForm, setShowForm] = useState(applicantOnly);
  const [expandedId, setExpandedId] = useState(null);
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const submitApplication = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const phone = formData.get("phone").trim();
    const course = formData.get("course").trim();
    const department = formData.get("department").trim();
    const semester = Number(formData.get("semester"));
    const education = formData.get("education").trim();

    if (rows.some((row) => row.email.toLowerCase() === email.toLowerCase())) {
      setFormError("An application with this email address already exists.");
      return;
    }

    const next = [
      ...rows,
      {
        id: nextId(rows, "ADM"),
        name,
        email,
        phone,
        course,
        department,
        semester,
        education,
        status: "Pending",
        date: new Date().toISOString().slice(0, 10),
      },
    ];
    setRows(next);
    write("sc_admissions", next);
    if (applicantOnly) event.currentTarget.reset();
    else setShowForm(false);
    setFormError("");
    setSuccessMessage(
      applicantOnly
        ? "Application submitted successfully. It is now pending review."
        : "Application submitted successfully.",
    );
  };

  const update = (id, status) => {
    const application = rows.find((row) => row.id === id);
    if (!application) return;

    let studentId = application.studentId;
    let students = read("sc_students");
    if (status === "Approved") {
      const result = ensureStudentRecord(application, students);
      students = result.students;
      studentId = result.studentId;
      if (result.created) write("sc_students", students);
    }

    const next = rows.map((row) =>
      row.id === id
        ? { ...row, status, ...(studentId ? { studentId } : {}) }
        : row,
    );
    setRows(next);
    write("sc_admissions", next);
    setSuccessMessage(
      status === "Approved"
        ? `${application.name} approved. Student ID: ${studentId}.`
        : `${application.name}'s application was rejected.`,
    );
  };

  return (
    <div className={applicantOnly ? "admission-portal-page" : undefined}>
      <PageTitle
        title={applicantOnly ? "Admission Portal" : "Admission Management"}
        subtitle={
          applicantOnly
            ? "Complete the form to apply for admission."
            : "Submit, review, and process student applications."
        }
        action={
          !applicantOnly && (
            <button
              className="primary-btn"
              onClick={() => {
                setShowForm((visible) => !visible);
                setFormError("");
                setSuccessMessage("");
              }}
            >
              {showForm ? "Cancel application" : "+ New application"}
            </button>
          )
        }
      />
      <section className="panel">
        <div className="panel-head">
          <h3>Applications</h3>
        </div>
        {showForm && (
          <form className="management-form" onSubmit={submitApplication}>
            <label>
              Full name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </label>
            <label>
              Phone
              <input name="phone" type="tel" autoComplete="tel" required />
            </label>
            <label>
              Course
              <input name="course" type="text" required />
            </label>
            <label>
              Department
              <input name="department" type="text" required />
            </label>
            <label>
              Semester
              <input name="semester" type="number" min="1" step="1" required />
            </label>
            <label>
              Previous education
              <input
                name="education"
                type="text"
                placeholder="e.g. Class 12, CBSE"
                required
              />
            </label>
            {formError && (
              <p className="form-error" role="alert">
                {formError}
              </p>
            )}
            <div className="management-form-actions">
              <button className="primary-btn" type="submit">
                Submit application
              </button>
            </div>
          </form>
        )}
        {successMessage && (
          <p className="form-success" role="status">
            {successMessage}
          </p>
        )}
        {!applicantOnly && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Application ID</th>
                  <th>Applicant</th>
                  <th>Course</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Student ID</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <Fragment key={r.id}>
                    <tr>
                      <td>{r.id}</td>
                      <td>
                        <strong>{r.name}</strong>
                        <small>{r.email}</small>
                      </td>
                      <td>{r.course}</td>
                      <td>{r.date}</td>
                      <td>
                        <b className={`status ${r.status.toLowerCase()}`}>
                          {r.status}
                        </b>
                      </td>
                      <td>{r.studentId || "—"}</td>
                      <td className="row-actions">
                        <button
                          className="text-btn"
                          onClick={() =>
                            setExpandedId(expandedId === r.id ? null : r.id)
                          }
                        >
                          {expandedId === r.id ? "Hide" : "Review"}
                        </button>
                        {r.status === "Pending" && (
                          <>
                            <button
                              className="text-btn"
                              onClick={() => update(r.id, "Approved")}
                            >
                              Approve
                            </button>
                            <button
                              className="text-btn danger"
                              onClick={() => update(r.id, "Rejected")}
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                    {expandedId === r.id && (
                      <tr>
                        <td colSpan="7">
                          <strong>Applicant details</strong>
                          <p>Phone: {r.phone || "Not provided"}</p>
                          <p>
                            Department: {r.department || "Not provided"} ·
                            Semester: {r.semester || "Not provided"}
                          </p>
                          <p>
                            Previous education: {r.education || "Not provided"}
                          </p>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
