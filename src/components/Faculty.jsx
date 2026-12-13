import { useState } from "react";
import { read, write } from "../data";
import { PageTitle } from "./shared";

export default function Faculty() {
  const [rows, setRows] = useState(() => read("sc_faculty"));
  const [showForm, setShowForm] = useState(false);
  const [formError, setFormError] = useState("");

  const addFaculty = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const department = formData.get("department").trim();
    const subjects = formData
      .get("subjects")
      .split(",")
      .map((subject) => subject.trim())
      .filter(Boolean);

    if (rows.some((faculty) => faculty.email.toLowerCase() === email.toLowerCase())) {
      setFormError("A faculty member with this email already exists.");
      return;
    }

    if (subjects.length === 0) {
      setFormError("Enter at least one subject.");
      return;
    }

    const nextId =
      rows.reduce((largestId, faculty) => {
        const match = /^FAC(\d+)$/.exec(faculty.id);
        return match ? Math.max(largestId, Number(match[1])) : largestId;
      }, 0) + 1;
    const next = [
      ...rows,
      {
        id: `FAC${String(nextId).padStart(3, "0")}`,
        name,
        email,
        department,
        subjects,
        status: "Active",
      },
    ];

    setRows(next);
    write("sc_faculty", next);
    setShowForm(false);
    setFormError("");
  };

  return (
    <>
      <PageTitle
        title="Faculty Management"
        subtitle="Manage faculty members and departments."
        action={
          <button
            className="primary-btn"
            onClick={() => {
              setShowForm(true);
              setFormError("");
            }}
          >
            + Add faculty
          </button>
        }
      />
      <section className="panel">
        <div className="panel-head">
          <h3>Faculty Directory</h3>
        </div>
        {showForm && (
          <form
            className="management-form"
            onSubmit={addFaculty}
            onReset={() => setFormError("")}
          >
            <label>
              Full name
              <input name="name" type="text" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" required />
            </label>
            <label>
              Department
              <input name="department" type="text" required />
            </label>
            <label>
              Subjects (comma-separated)
              <input name="subjects" type="text" required />
            </label>
            {formError && (
              <p className="form-error" role="alert">
                {formError}
              </p>
            )}
            <div className="management-form-actions">
              <button className="primary-btn" type="submit">
                Save faculty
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
                <th>Name</th>
                <th>Department</th>
                <th>Subjects</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong>{r.name}</strong>
                    <small>{r.email}</small>
                  </td>
                  <td>{r.department}</td>
                  <td>{r.subjects.join(", ")}</td>
                  <td>
                    <b className="status active">{r.status}</b>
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
