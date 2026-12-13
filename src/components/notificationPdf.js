import { createPdfDocument, createPdfUrl } from "./pdfDocument";

export function createExaminationSchedulePdf(notification) {
  const pdf = createPdfDocument("Python Examination Schedule", [
    "Examination: Python",
    "Exam date: 28 November 2026",
    `Announcement date: ${notification.date}`,
    "",
    "EXAM SCHEDULE",
    "Subject: Python",
    "Date: 28 November 2026",
    "Time: Please confirm with the campus department.",
    "Venue: Please confirm with the campus department.",
    "",
    "ANNOUNCEMENT",
    notification.message,
    `Audience: ${notification.audience}`,
    "",
    "IMPORTANT",
    "The announcement does not provide an exam time or venue.",
    "Contact your campus department to confirm these details.",
  ]);
  return createPdfUrl(pdf);
}

export function createFeePaymentReminderPdf(
  notification,
  { student, studentFee, feeStructures },
) {
  const lines = [
    `Reminder date: ${notification.date}`,
    "",
    "STUDENT FEE DETAILS",
    `Student: ${student?.name || "All students"}`,
    `Student ID: ${student?.id || "Not specified"}`,
    `Department: ${student?.department || "Not specified"}`,
    `Course: ${student?.courseId || "See course-wise structure below"}`,
  ];

  if (student && studentFee) {
    lines.push(
      `Annual course fee: INR ${studentFee.annualFee.toLocaleString("en-IN")}`,
    );
  } else {
    lines.push("", "ANNUAL COURSE FEE STRUCTURE");
    feeStructures.forEach((structure) => {
      lines.push(
        `${structure.course}: INR ${structure.annualFee.toLocaleString("en-IN")} per year`,
      );
    });
    if (student && !studentFee) {
      lines.push(
        "",
        "No fee structure is configured for this course.",
        "Contact the accounts department to confirm the amount.",
      );
    }
  }

  lines.push(
    "",
    "MANDATORY NOTICE",
    "Submission of the applicable course fee is mandatory.",
    "Please contact the accounts department for payment instructions and due date.",
  );

  return createPdfUrl(createPdfDocument("Mandatory Fee Payment Reminder", lines));
}
