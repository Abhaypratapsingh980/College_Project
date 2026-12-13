const escapePdfText = (text) =>
  String(text)
    .replace(/[^\x20-\x7E]/g, "?")
    .replace(/[\\()]/g, "\\$&");

export function createPdfDocument(title, lines) {
  const linesPerPage = 36;
  const pages = [];
  for (let index = 0; index < lines.length; index += linesPerPage) {
    pages.push(lines.slice(index, index + linesPerPage));
  }
  const documentPages = pages.length ? pages : [[]];
  const objects = [];
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = `<< /Type /Pages /Kids [${documentPages
    .map((_, index) => `${4 + index * 2} 0 R`)
    .join(" ")}] /Count ${documentPages.length} >>`;
  objects[3] =
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";

  documentPages.forEach((pageLines, index) => {
    const pageId = 4 + index * 2;
    const contentId = pageId + 1;
    const textLines = pageLines
      .map(
        (line, lineIndex) =>
          `${lineIndex === 0 ? "/F1 16 Tf" : "/F1 11 Tf"}\n${
            lineIndex === 0 ? "0 -30 Td" : "0 -17 Td"
          }\n(${escapePdfText(line)}) Tj`,
      )
      .join("\n");
    const stream = [
      "BT",
      "0 g",
      "/F1 18 Tf",
      "54 742 Td",
      `(${escapePdfText(title)}) Tj`,
      textLines,
      "ET",
      "BT",
      "/F1 9 Tf",
      "500 30 Td",
      `(Page ${index + 1} of ${documentPages.length}) Tj`,
      "ET",
    ].join("\n");
    objects[pageId] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] ` +
      `/Resources << /ProcSet [/PDF /Text] /Font << /F1 3 0 R >> >> ` +
      `/Contents ${contentId} 0 R >>`;
    objects[contentId] =
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
  });

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (let index = 1; index < objects.length; index += 1) {
    offsets[index] = pdf.length;
    pdf += `${index} 0 obj\n${objects[index]}\nendobj\n`;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let index = 1; index < objects.length; index += 1) {
    pdf += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
  }
  pdf +=
    `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\n` +
    `startxref\n${xrefOffset}\n%%EOF`;
  return pdf;
}

export function createPdfUrl(pdf) {
  return URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
}

export function openPdfDocument(pdf) {
  const pdfUrl = createPdfUrl(pdf);
  const link = document.createElement("a");
  link.href = pdfUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(pdfUrl), 60000);
}
