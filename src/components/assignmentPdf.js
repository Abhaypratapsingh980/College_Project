import { createPdfDocument, openPdfDocument } from "./pdfDocument";

export function createAssignmentPdf(assignment) {
  const wrap = (text, maxLength = 78) => {
    const words = String(text).split(/\s+/);
    const lines = [];
    let line = "";
    words.forEach((word) => {
      if (line && `${line} ${word}`.length > maxLength) {
        lines.push(line);
        line = word;
      } else {
        line = line ? `${line} ${word}` : word;
      }
    });
    if (line) lines.push(line);
    return lines;
  };
  const lines = [
    `Assignment: ${assignment.title}`,
    `Subject: ${assignment.subject}    Course: ${assignment.course}`,
    `Due date: ${assignment.dueDate}    Total marks: ${assignment.totalMarks}`,
    "",
    "OVERVIEW",
    ...wrap(assignment.description || "Complete the assignment as described."),
    "",
    "TASKS",
    ...(assignment.instructions || ["Follow the assignment brief."]).flatMap(
      (instruction, index) => wrap(`${index + 1}. ${instruction}`),
    ),
    "",
    "DELIVERABLES",
    ...(assignment.deliverables || ["Submit your completed work."]).flatMap(
      (deliverable) => wrap(`- ${deliverable}`),
    ),
    "",
    "SUBMISSION",
    "Submit your work through the Assignments page before the due date.",
  ];
  return createPdfDocument("Smart Campus | Assignment Brief", lines);
}

export function openAssignmentPdf(assignment) {
  openPdfDocument(createAssignmentPdf(assignment));
}
