import { jsPDF } from "jspdf";
import type { ComplaintFormData, EvidenceSnapshot } from "../types/cybertab";

interface PdfLabels {
  docTitle: string;
  docSubtitle: string;
  draftBanner: string;
  sectionComplainant: string;
  sectionIncident: string;
  sectionFinancial: string;
  sectionDescription: string;
  sectionEvidence: string;
  sectionChannels: string;
  fieldName: string;
  fieldPhone: string;
  fieldEmail: string;
  fieldCityState: string;
  fieldDate: string;
  fieldTime: string;
  fieldChannel: string;
  fieldLossStatus: string;
  lossYes: string;
  lossNo: string;
  fieldAmount: string;
  fieldTxnId: string;
  fieldBank: string;
  fieldSuspect: string;
  fieldAnalyzedAt: string;
  fieldRiskAssessment: string;
  riskLevelLabel?: string;
  fieldCategory: string;
  fieldSubmittedText: string;
  fieldScreenshot: string;
  fieldAdditionalEvidence: string;
  notProvided: string;
  officialChannelNote: string;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const safeText = (text || "").trim();
  if (!safeText) return ["-"];

  const paragraphs = safeText.split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/);
    let currentLine = "";

    for (const word of words) {
      if (!word) continue;
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width <= maxWidth) {
        currentLine = testLine;
      } else {
        if (currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          // Break single very long string (like a URL or transaction reference)
          let chunk = "";
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width <= maxWidth) {
              chunk += ch;
            } else {
              lines.push(chunk);
              chunk = ch;
            }
          }
          currentLine = chunk;
        }
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }
  }

  return lines.length > 0 ? lines : ["-"];
}

export function generateComplaintPdf(
  form: ComplaintFormData,
  evidence: EvidenceSnapshot,
  labels: PdfLabels,
  isRtl = false
): string {
  // Render onto high-DPI A4 portrait canvases so all Indian scripts (Hindi, Telugu,
  // Urdu, Tamil, Kannada, Bengali) and English render cleanly with zero glyph corruption.
  const pageWidthPx = 1240;
  const pageHeightPx = 1754;
  const marginX = 84;
  const contentWidth = pageWidthPx - marginX * 2;
  const bottomLimit = pageHeightPx - 90;

  const pages: HTMLCanvasElement[] = [];

  const createPage = (isFirst: boolean): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; y: number } => {
    const canvas = document.createElement("canvas");
    canvas.width = pageWidthPx;
    canvas.height = pageHeightPx;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Could not initialize PDF canvas renderer.");
    }

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, pageWidthPx, pageHeightPx);

    if (isFirst) {
      // Royal Blue official header band
      ctx.fillStyle = "#1e3a8a";
      ctx.fillRect(0, 0, pageWidthPx, 172);

      ctx.fillStyle = "#06b6d4";
      ctx.fillRect(0, 172, pageWidthPx, 8);

      ctx.fillStyle = "#ffffff";
      ctx.font = "700 34px 'Plus Jakarta Sans', 'Public Sans', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(labels.docTitle, marginX, 74, contentWidth);

      ctx.fillStyle = "#dbeafe";
      ctx.font = "500 21px 'Public Sans', sans-serif";
      ctx.fillText(labels.docSubtitle, marginX, 118, contentWidth);

      // Generated timestamp
      ctx.fillStyle = "#93c5fd";
      ctx.font = "400 17px 'Public Sans', sans-serif";
      ctx.fillText(`CyberTab · ${new Date().toLocaleDateString("en-IN")}`, marginX, 150);

      pages.push(canvas);
      return { canvas, ctx, y: 215 };
    }

    // Continuation page subtle header
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(0, 0, pageWidthPx, 14);
    pages.push(canvas);
    return { canvas, ctx, y: 74 };
  };

  let current = createPage(true);

  const ensureSpace = (neededHeight: number) => {
    if (current.y + neededHeight > bottomLimit) {
      current = createPage(false);
    }
  };

  const drawDraftNotice = (text: string) => {
    current.ctx.font = "600 20px 'Public Sans', sans-serif";
    const lines = wrapCanvasText(current.ctx, text, contentWidth - 48);
    const boxHeight = lines.length * 30 + 36;
    ensureSpace(boxHeight + 20);

    current.ctx.fillStyle = "#eff6ff";
    current.ctx.strokeStyle = "#93c5fd";
    current.ctx.lineWidth = 2;
    current.ctx.fillRect(marginX, current.y, contentWidth, boxHeight);
    current.ctx.strokeRect(marginX, current.y, contentWidth, boxHeight);

    current.ctx.fillStyle = "#1e3a8a";
    current.ctx.textAlign = isRtl ? "right" : "left";
    const textX = isRtl ? marginX + contentWidth - 24 : marginX + 24;
    let ty = current.y + 38;
    for (const line of lines) {
      current.ctx.fillText(line, textX, ty);
      ty += 30;
    }
    current.y += boxHeight + 34;
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(70);
    current.ctx.fillStyle = "#0f172a";
    current.ctx.font = "700 25px 'Plus Jakarta Sans', 'Public Sans', sans-serif";
    current.ctx.textAlign = isRtl ? "right" : "left";
    current.ctx.fillText(title, isRtl ? marginX + contentWidth : marginX, current.y);
    current.y += 14;

    current.ctx.strokeStyle = "#cbd5e1";
    current.ctx.lineWidth = 2;
    current.ctx.beginPath();
    current.ctx.moveTo(marginX, current.y);
    current.ctx.lineTo(marginX + contentWidth, current.y);
    current.ctx.stroke();
    current.y += 30;
  };

  const drawField = (label: string, value: string) => {
    const cleanValue = value.trim() ? value.trim() : labels.notProvided;
    current.ctx.font = "600 20px 'Public Sans', sans-serif";
    const labelText = `${label}:`;
    current.ctx.font = "400 20px 'Public Sans', sans-serif";
    const valueLines = wrapCanvasText(current.ctx, cleanValue, contentWidth - 340);
    const blockHeight = Math.max(32, valueLines.length * 29) + 12;

    ensureSpace(blockHeight);

    if (isRtl) {
      current.ctx.textAlign = "right";
      current.ctx.fillStyle = "#475569";
      current.ctx.font = "600 20px 'Public Sans', sans-serif";
      current.ctx.fillText(labelText, marginX + contentWidth, current.y);

      current.ctx.fillStyle = "#0f172a";
      current.ctx.font = "400 20px 'Public Sans', sans-serif";
      let ly = current.y;
      for (const line of valueLines) {
        current.ctx.fillText(line, marginX + contentWidth - 320, ly);
        ly += 29;
      }
    } else {
      current.ctx.textAlign = "left";
      current.ctx.fillStyle = "#475569";
      current.ctx.font = "600 20px 'Public Sans', sans-serif";
      current.ctx.fillText(labelText, marginX, current.y, 310);

      current.ctx.fillStyle = "#0f172a";
      current.ctx.font = "400 20px 'Public Sans', sans-serif";
      let ly = current.y;
      for (const line of valueLines) {
        current.ctx.fillText(line, marginX + 330, ly);
        ly += 29;
      }
    }

    current.y += blockHeight;
  };

  const drawBlockParagraph = (label: string, text: string) => {
    const cleanText = text.trim() ? text.trim() : labels.notProvided;
    ensureSpace(80);
    current.ctx.textAlign = isRtl ? "right" : "left";
    current.ctx.fillStyle = "#475569";
    current.ctx.font = "600 20px 'Public Sans', sans-serif";
    current.ctx.fillText(`${label}:`, isRtl ? marginX + contentWidth : marginX, current.y);
    current.y += 30;

    current.ctx.font = "400 20px 'Public Sans', sans-serif";
    const lines = wrapCanvasText(current.ctx, cleanText, contentWidth - 36);
    const boxHeight = lines.length * 29 + 28;
    ensureSpace(boxHeight + 16);

    current.ctx.fillStyle = "#f8fafc";
    current.ctx.strokeStyle = "#e2e8f0";
    current.ctx.lineWidth = 1.5;
    current.ctx.fillRect(marginX, current.y - 20, contentWidth, boxHeight);
    current.ctx.strokeRect(marginX, current.y - 20, contentWidth, boxHeight);

    current.ctx.fillStyle = "#0f172a";
    let ly = current.y + 8;
    for (const line of lines) {
      current.ctx.fillText(line, isRtl ? marginX + contentWidth - 18 : marginX + 18, ly);
      ly += 29;
    }
    current.y += boxHeight + 12;
  };

  // Build Document Body
  drawDraftNotice(labels.draftBanner);

  drawSectionHeader(labels.sectionComplainant);
  drawField(labels.fieldName, form.fullName);
  drawField(labels.fieldPhone, form.phoneNumber);
  drawField(labels.fieldEmail, form.email);
  drawField(labels.fieldCityState, form.cityState);
  current.y += 18;

  drawSectionHeader(labels.sectionIncident);
  drawField(labels.fieldDate, form.incidentDate);
  drawField(labels.fieldTime, form.incidentTime);
  drawField(labels.fieldChannel, form.channel);
  drawField(
    labels.fieldLossStatus,
    form.hasFinancialLoss === "yes" ? labels.lossYes : labels.lossNo
  );
  current.y += 18;

  if (form.hasFinancialLoss === "yes") {
    drawSectionHeader(labels.sectionFinancial);
    drawField(
      labels.fieldAmount,
      form.amountLostInr ? `INR ${form.amountLostInr}` : ""
    );
    drawField(labels.fieldTxnId, form.transactionId);
    drawField(labels.fieldBank, form.bankOrWallet);
    drawField(labels.fieldSuspect, form.suspectIdentifier);
    current.y += 18;
  }

  drawSectionHeader(labels.sectionDescription);
  drawBlockParagraph(labels.sectionDescription, form.incidentDescription);
  current.y += 12;

  drawSectionHeader(labels.sectionEvidence);
  drawField(labels.fieldAnalyzedAt, evidence.analyzedAt);
  drawField(labels.fieldRiskAssessment, labels.riskLevelLabel ?? evidence.riskLevel);
  drawField(labels.fieldCategory, evidence.scamCategory);
  if (evidence.imageFileName) {
    drawField(labels.fieldScreenshot, evidence.imageFileName);
  }
  if (evidence.submittedText) {
    drawBlockParagraph(labels.fieldSubmittedText, evidence.submittedText);
  }
  if (form.evidenceNotes.trim()) {
    drawBlockParagraph(labels.fieldAdditionalEvidence, form.evidenceNotes);
  }
  current.y += 12;

  drawSectionHeader(labels.sectionChannels);
  drawBlockParagraph(labels.sectionChannels, labels.officialChannelNote);

  // Add page numbers at bottom of each page
  pages.forEach((canvas, idx) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#64748b";
    ctx.font = "400 17px 'Public Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      `CyberTab Draft Document · Page ${idx + 1} of ${pages.length}`,
      pageWidthPx / 2,
      pageHeightPx - 36
    );
  });

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  pages.forEach((canvas, index) => {
    if (index > 0) pdf.addPage();
    const imgData = canvas.toDataURL("image/jpeg", 0.94);
    pdf.addImage(imgData, "JPEG", 0, 0, 210, 297);
  });

  const dateTag = form.incidentDate || new Date().toISOString().slice(0, 10);
  const fileName = `CyberTab_Complaint_Draft_${dateTag}.pdf`;
  pdf.save(fileName);
  return fileName;
}
