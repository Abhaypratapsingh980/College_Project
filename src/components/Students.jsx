import { useState } from "react";
import { Search } from "lucide-react";
import { read, write } from "../data";
import { PageTitle } from "./shared";

export default function Students() {
  const [rows, setRows] = useState(() => read("sc_students"));
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formError, setFormError] = useState("");
  const filtered = rows.filter((r) =>
    `${r.name} ${r.id} ${r.courseId}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const addStudent = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const phone = formData.get("phone").trim();
    const courseId = formData.get("courseId").trim();
    const department = formData.get("department").trim();
    const semester = Number(formData.get("semester"));

    if (rows.some((student) => student.email.toLowerCase() === email.toLowerCase())) {
      setFormError("A student with this email already exists.");
      return;
    }

    if (!Number.isInteger(semester) || semester < 1) {
      setFormError("Semester must be a whole number greater than 0.");
      return;
    }

    const nextId =
      rows.reduce((largestId, student) => {
        const match = /^STU(\d+)$/.exec(student.id);
        return match ? Math.max(largestId, Number(match[1])) : largestId;
      }, 0) + 1;
    const next = [
      ...rows,
      {
        id: `STU${String(nextId).padStart(3, "0")}`,
        name,
        email,
        phone,
        courseId,
        department,
        semester,
        status: "Active",
      },
    ];

    setRows(next);
    write("sc_students", next);
    setShowForm(false);
    setFormError("");
    setQuery("");
  };
  const remove = (id) => {
    if (window.confirm("Delete this student?")) {
      const next = rows.filter((r) => r.id !== id);
      setRows(next);
      write("sc_students", next);
    }
  };
  return (
    <>
      <PageTitle
        title="Student Management"
        subtitle="Manage student records and profiles."
        action={
          <button
            className="primary-btn"
            onClick={() => {
              setShowForm(true);
              setFormError("");
            }}
          >
            + Add student
          </button>
        }
      />
      <section className="panel">
        <div className="panel-head">
          <h3>Student Directory</h3>
          <div className="search inline">
            <Search />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or ID"
            />
          </div>
        </div>
        {showForm && (
          <form className="management-form" onSubmit={addStudent}>
            <label>
              Full name
              <input name="name" type="text" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" required />
            </label>
            <label>
              Phone
              <input name="phone" type="tel" required />
            </label>
            <label>
              Course
              <input name="courseId" type="text" required />
            </label>
            <label>
              Department
              <input name="department" type="text" required />
            </label>
            <label>
              Semester
              <input
                name="semester"
                type="number"
                min="1"
                step="1"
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
                Save student
              </button>
              <button
                className="secondary-btn"
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setFormError("");
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Semester</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>
                    <strong>{r.name}</strong>
                    <small>{r.email}</small>
                  </td>
                  <td>{r.courseId}</td>
                  <td>{r.semester}</td>
                  <td>
                    <b className="status active">{r.status}</b>
                  </td>
                  <td className="row-actions">
                    <button className="text-btn">View</button>
                    <button
                      className="text-btn danger"
                      onClick={() => remove(r.id)}
                    >
                      Delete
                    </button>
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
