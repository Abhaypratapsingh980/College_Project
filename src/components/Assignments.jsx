import { useState } from "react";
import { BookOpen } from "lucide-react";
import { read, write } from "../data";
import { openAssignmentPdf } from "./assignmentPdf";
import { PageTitle } from "./shared";

export default function Assignments({ user }) {
  const rows = read("sc_assignments");
  const [submissions, setSubmissions] = useState(() => read("sc_submissions"));
  const submit = (a) => {
    if (
      submissions.some(
        (s) => s.assignmentId === a.id && s.studentId === user.studentId,
      )
    ) {
      alert("Already submitted");
      return;
    }
    const next = [
      ...submissions,
      {
        id: `SUB${submissions.length + 1}`,
        assignmentId: a.id,
        studentId: user.studentId,
        status: "Submitted",
        submittedDate: "2026-12-02",
      },
    ];
    setSubmissions(next);
    write("sc_submissions", next);
  };
  return (
    <>
      <PageTitle
        title="Assignments"
        subtitle="Create and submit learning tasks."
      />
      <div className="assignment-grid">
        {rows.map((a) => (
          <article className="assignment-card" key={a.id}>
            <div className="assignment-icon">
              <BookOpen />
            </div>
            <div>
              <span>
                {a.subject} · {a.course}
              </span>
              <h3>{a.title}</h3>
              <p>
                Due {a.dueDate} · {a.totalMarks} marks
              </p>
              <p className="assignment-description">{a.description}</p>
              <div className="assignment-actions">
                <button
                  className="secondary-btn"
                  type="button"
                  onClick={() => openAssignmentPdf(a)}
                >
                  View PDF
                </button>
                {user.role === "student" && (
                  <button
                    className="primary-btn"
                    type="button"
                    onClick={() => submit(a)}
                  >
                    Submit assignment
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
