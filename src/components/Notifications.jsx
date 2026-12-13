import { useEffect, useState } from "react";
import { Megaphone } from "lucide-react";
import {
  feeStructures,
  findFeeStructure,
  money,
  read,
  write,
} from "../data";
import {
  createExaminationSchedulePdf,
  createFeePaymentReminderPdf,
} from "./notificationPdf";
import { PageTitle } from "./shared";

export default function Notifications({ user }) {
  const [rows, setRows] = useState(() => read("sc_notifications"));
  const [pdfUrl, setPdfUrl] = useState("");
  const [pdfTitle, setPdfTitle] = useState("");
  const [pdfFilename, setPdfFilename] = useState("");
  const student = user?.studentId
    ? read("sc_students").find((row) => row.id === user.studentId)
    : null;
  const studentFee = findFeeStructure(student?.courseId);

  useEffect(() => () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
  }, [pdfUrl]);

  const mark = (id) => {
    const next = rows.map((r) => (r.id === id ? { ...r, read: true } : r));
    setRows(next);
    write("sc_notifications", next);
  };

  const openNotification = (notification) => {
    mark(notification.id);
    if (notification.title === "Python examination schedule") {
      setPdfTitle("Python Examination Schedule");
      setPdfFilename("Python_Examination_Schedule.pdf");
      setPdfUrl(createExaminationSchedulePdf(notification));
    } else if (notification.title === "Fee payment reminder") {
      setPdfTitle("Mandatory Fee Payment Reminder");
      setPdfFilename(
        `Fee_Payment_Reminder_${student?.id || "Course_Structure"}.pdf`,
      );
      setPdfUrl(
        createFeePaymentReminderPdf(notification, {
          student,
          studentFee,
          feeStructures,
        }),
      );
    }
  };

  const closePdf = () => setPdfUrl("");

  return (
    <>
      <PageTitle
        title="Notifications"
        subtitle="Campus announcements and reminders."
      />
      <div className="notification-list">
        {rows.map((n) => (
          <button
            key={n.id}
            className={`notification ${n.read ? "read" : ""}`}
            onClick={() => openNotification(n)}
          >
            <div className="notification-icon">
              <Megaphone />
            </div>
            <div>
              <strong>{n.title}</strong>
              <p>
                {n.title === "Fee payment reminder"
                  ? student && studentFee
                    ? `${student.courseId} (${student.department}) annual fee: ${money(studentFee.annualFee)}. Fee submission is mandatory.`
                    : "Annual course fee submission is mandatory. Open this reminder for course-wise amounts and the PDF."
                  : n.message}
              </p>
              <span>
                {n.audience} · {n.date}
              </span>
            </div>
            {!n.read && <i />}
          </button>
        ))}
      </div>
      {pdfUrl && (
        <div className="pdf-modal-backdrop" onClick={closePdf}>
          <section
            className="pdf-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="notification-pdf-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="pdf-modal-header">
              <h2 id="notification-pdf-title">{pdfTitle}</h2>
              <a className="primary-btn" href={pdfUrl} download={pdfFilename}>
                Download PDF
              </a>
              <button
                className="secondary-btn"
                type="button"
                onClick={closePdf}
              >
                Close
              </button>
            </div>
            <iframe
              title={pdfTitle}
              src={pdfUrl}
            />
          </section>
        </div>
      )}
    </>
  );
}
