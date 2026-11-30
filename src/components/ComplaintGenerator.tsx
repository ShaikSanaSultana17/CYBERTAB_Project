import {
  CheckCircle2,
  Download,
  Edit3,
  FileText,
  Info,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { TranslationPack } from "../i18n/translations";
import type { ComplaintFormData, EvidenceSnapshot } from "../types/cybertab";
import { generateComplaintPdf } from "../utils/pdfGenerator";

interface ComplaintGeneratorProps {
  t: TranslationPack;
  isRtl: boolean;
  evidence: EvidenceSnapshot;
  onClose: () => void;
}

export function ComplaintGenerator({
  t,
  isRtl,
  evidence,
  onClose,
}: ComplaintGeneratorProps) {
  const c = t.complaint;

  const [step, setStep] = useState<"form" | "review">("form");
  const [error, setError] = useState<string | null>(null);
  const [successFile, setSuccessFile] = useState<string | null>(null);

  const [form, setForm] = useState<ComplaintFormData>({
    fullName: "",
    phoneNumber: "",
    email: "",
    cityState: "",
    incidentDate: "",
    incidentTime: "",
    channel: c.channels[0] ?? "SMS / Text Message",
    hasFinancialLoss: "no",
    amountLostInr: "",
    transactionId: "",
    bankOrWallet: "",
    suspectIdentifier: "",
    incidentDescription: "",
    evidenceNotes: "",
  });

  const selectedChannelIdxRef = useRef(0);

  useEffect(() => {
    const mapped = c.channels[selectedChannelIdxRef.current] ?? c.channels[0];
    if (mapped) {
      setForm((prev) => ({ ...prev, channel: mapped }));
    }
  }, [c]);

  const updateField = <K extends keyof ComplaintFormData>(
    key: K,
    value: ComplaintFormData[K]
  ) => {
    if (key === "channel" && typeof value === "string") {
      const idx = c.channels.indexOf(value);
      if (idx >= 0) {
        selectedChannelIdxRef.current = idx;
      }
    }
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError(null);
    if (successFile) setSuccessFile(null);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.fullName.trim() ||
      !form.phoneNumber.trim() ||
      !form.cityState.trim() ||
      !form.incidentDate.trim() ||
      !form.incidentDescription.trim()
    ) {
      setError(c.validationRequired);
      return;
    }
    setError(null);
    setStep("review");
  };

  const handleDownloadPdf = () => {
    try {
      const fileName = generateComplaintPdf(
        form,
        evidence,
        {
          docTitle: c.previewTitle,
          docSubtitle: c.previewSubtitle,
          draftBanner: `${c.draftNoticeTitle}: ${c.draftNoticeBody}`,
          sectionComplainant: c.sectionComplainant,
          sectionIncident: c.sectionIncident,
          sectionFinancial: c.sectionFinancial,
          sectionDescription: c.sectionDescription,
          sectionEvidence: c.sectionEvidence,
          sectionChannels: c.sectionChannels,
          fieldName: c.fullName,
          fieldPhone: c.phoneNumber,
          fieldEmail: c.email,
          fieldCityState: c.cityState,
          fieldDate: c.incidentDate,
          fieldTime: c.incidentTime,
          fieldChannel: c.channel,
          fieldLossStatus: c.hasFinancialLoss,
          lossYes: c.yesLabel,
          lossNo: c.noLabel,
          fieldAmount: c.amountLostInr,
          fieldTxnId: c.transactionId,
          fieldBank: c.bankOrWallet,
          fieldSuspect: c.suspectIdentifier,
          fieldAnalyzedAt: c.fieldAnalyzedAt,
          fieldRiskAssessment: c.fieldRiskAssessment,
          riskLevelLabel: t.detector.riskLabels[evidence.riskLevel],
          fieldCategory: c.fieldCategory,
          fieldSubmittedText: c.fieldSubmittedText,
          fieldScreenshot: c.fieldScreenshot,
          fieldAdditionalEvidence: c.evidenceNotes,
          notProvided: c.notProvided,
          officialChannelNote: c.officialChannelNote,
        },
        isRtl
      );
      setSuccessFile(fileName);
    } catch {
      setError("Could not generate the PDF file in this browser. Please try again.");
    }
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="mt-8 rounded-2xl border border-blue-200 bg-white p-6 sm:p-8"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2.5 text-blue-950">
            <FileText className="h-6 w-6 text-blue-900 shrink-0" aria-hidden="true" />
            <h3 className="text-xl font-bold sm:text-2xl">{c.heading}</h3>
          </div>
          <p className="mt-1.5 text-base text-slate-700">{c.subheading}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="focus-ring inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          <span>{c.closeComplaintButton}</span>
        </button>
      </div>

      {/* Prominent Draft Notice */}
      <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-blue-950">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-800" aria-hidden="true" />
          <div>
            <p className="font-bold">{c.draftNoticeTitle}</p>
            <p className="mt-1 leading-relaxed text-slate-800">{c.draftNoticeBody}</p>
          </div>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-semibold">
        <span
          className={
            step === "form" ? "text-blue-900 underline underline-offset-4" : "text-slate-500"
          }
        >
          {c.stepFormLabel}
        </span>
        <span aria-hidden="true" className="text-slate-400">
          /
        </span>
        <span
          className={
            step === "review" ? "text-blue-900 underline underline-offset-4" : "text-slate-500"
          }
        >
          {c.stepReviewLabel}
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
        >
          {error}
        </div>
      )}

      {successFile && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3.5 text-sm font-medium text-emerald-950"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <p className="font-semibold">{successFile}</p>
            <p className="mt-0.5 text-emerald-900">{c.pdfSuccessMessage}</p>
          </div>
        </div>
      )}

      {step === "form" ? (
        <form onSubmit={handleReviewSubmit} className="mt-6 space-y-6" noValidate>
          {/* Complainant Details */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="comp-name"
                className="block text-sm font-semibold text-slate-800"
              >
                {c.fullName} <span className="text-red-700">*</span>
              </label>
              <input
                id="comp-name"
                type="text"
                required
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                className="focus-ring mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="comp-phone"
                className="block text-sm font-semibold text-slate-800"
              >
                {c.phoneNumber} <span className="text-red-700">*</span>
              </label>
              <input
                id="comp-phone"
                type="tel"
                required
                value={form.phoneNumber}
                onChange={(e) => updateField("phoneNumber", e.target.value)}
                className="focus-ring mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="comp-email"
                className="block text-sm font-semibold text-slate-800"
              >
                {c.email}
              </label>
              <input
                id="comp-email"
                type="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="focus-ring mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="comp-city"
                className="block text-sm font-semibold text-slate-800"
              >
                {c.cityState} <span className="text-red-700">*</span>
              </label>
              <input
                id="comp-city"
                type="text"
                required
                value={form.cityState}
                onChange={(e) => updateField("cityState", e.target.value)}
                className="focus-ring mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900"
              />
            </div>
          </div>

          {/* Incident Date, Time, Channel */}
          <div className="grid grid-cols-1 gap-5 border-t border-slate-200 pt-6 sm:grid-cols-3">
            <div>
              <label
                htmlFor="comp-date"
                className="block text-sm font-semibold text-slate-800"
              >
                {c.incidentDate} <span className="text-red-700">*</span>
              </label>
              <input
                id="comp-date"
                type="date"
                required
                max={new Date().toISOString().slice(0, 10)}
                value={form.incidentDate}
                onChange={(e) => updateField("incidentDate", e.target.value)}
                className="focus-ring mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="comp-time"
                className="block text-sm font-semibold text-slate-800"
              >
                {c.incidentTime}
              </label>
              <input
                id="comp-time"
                type="time"
                value={form.incidentTime}
                onChange={(e) => updateField("incidentTime", e.target.value)}
                className="focus-ring mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="comp-channel"
                className="block text-sm font-semibold text-slate-800"
              >
                {c.channel}
              </label>
              <select
                id="comp-channel"
                value={form.channel}
                onChange={(e) => updateField("channel", e.target.value)}
                className="focus-ring mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900"
              >
                {c.channels.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Financial Loss Toggle */}
          <div className="border-t border-slate-200 pt-6">
            <fieldset>
              <legend className="text-sm font-semibold text-slate-800">
                {c.hasFinancialLoss}
              </legend>
              <div className="mt-2.5 flex flex-wrap gap-3">
                <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50">
                  <input
                    type="radio"
                    name="financialLoss"
                    value="no"
                    checked={form.hasFinancialLoss === "no"}
                    onChange={() => updateField("hasFinancialLoss", "no")}
                    className="h-4 w-4 accent-blue-900"
                  />
                  <span>{c.noLabel}</span>
                </label>

                <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50">
                  <input
                    type="radio"
                    name="financialLoss"
                    value="yes"
                    checked={form.hasFinancialLoss === "yes"}
                    onChange={() => updateField("hasFinancialLoss", "yes")}
                    className="h-4 w-4 accent-blue-900"
                  />
                  <span>{c.yesLabel}</span>
                </label>
              </div>
            </fieldset>

            {form.hasFinancialLoss === "yes" && (
              <div className="mt-5 grid grid-cols-1 gap-5 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="comp-amount"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {c.amountLostInr}
                  </label>
                  <input
                    id="comp-amount"
                    type="text"
                    inputMode="decimal"
                    value={form.amountLostInr}
                    onChange={(e) => updateField("amountLostInr", e.target.value)}
                    className="focus-ring mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="comp-txn"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {c.transactionId}
                  </label>
                  <input
                    id="comp-txn"
                    type="text"
                    value={form.transactionId}
                    onChange={(e) => updateField("transactionId", e.target.value)}
                    className="focus-ring mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="comp-bank"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {c.bankOrWallet}
                  </label>
                  <input
                    id="comp-bank"
                    type="text"
                    value={form.bankOrWallet}
                    onChange={(e) => updateField("bankOrWallet", e.target.value)}
                    className="focus-ring mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="comp-suspect"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {c.suspectIdentifier}
                  </label>
                  <input
                    id="comp-suspect"
                    type="text"
                    value={form.suspectIdentifier}
                    onChange={(e) => updateField("suspectIdentifier", e.target.value)}
                    className="focus-ring mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Description & Evidence Notes */}
          <div className="space-y-5 border-t border-slate-200 pt-6">
            <div>
              <label
                htmlFor="comp-desc"
                className="block text-sm font-semibold text-slate-800"
              >
                {c.incidentDescription} <span className="text-red-700">*</span>
              </label>
              <textarea
                id="comp-desc"
                rows={4}
                required
                value={form.incidentDescription}
                onChange={(e) => updateField("incidentDescription", e.target.value)}
                className="focus-ring mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-base text-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="comp-evidence"
                className="block text-sm font-semibold text-slate-800"
              >
                {c.evidenceNotes}
              </label>
              <p className="mt-0.5 text-xs text-slate-600">{c.evidenceNotesHint}</p>
              <textarea
                id="comp-evidence"
                rows={2}
                value={form.evidenceNotes}
                onChange={(e) => updateField("evidenceNotes", e.target.value)}
                className="focus-ring mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-base text-slate-900"
              />
            </div>
          </div>

          {/* Analyzed Evidence Summary Preview */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">{c.sectionEvidence}</p>
            <p className="mt-1">
              {evidence.scamCategory} · {t.detector.riskLabels[evidence.riskLevel]} · {evidence.analyzedAt}
            </p>
            {evidence.imageFileName && (
              <p className="mt-1">
                {c.fieldScreenshot}: {evidence.imageFileName}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="focus-ring inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-900 px-6 py-3 text-base font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer"
            >
              <FileText className="h-5 w-5" aria-hidden="true" />
              <span>{c.reviewButton}</span>
            </button>
          </div>
        </form>
      ) : (
        /* Step 2: Review Document Before Downloading */
        <div className="mt-6 space-y-6">
          <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white">
            <div className="bg-blue-900 px-6 py-5 text-white">
              <h4 className="text-lg font-bold tracking-tight">{c.previewTitle}</h4>
              <p className="mt-1 text-sm text-blue-100">{c.previewSubtitle}</p>
            </div>

            <div className="space-y-6 p-6 text-sm text-slate-800 sm:text-base">
              <div>
                <h5 className="border-b border-slate-200 pb-1.5 font-bold text-blue-950">
                  {c.sectionComplainant}
                </h5>
                <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">{c.fullName}</dt>
                    <dd className="font-medium text-slate-900">{form.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">{c.phoneNumber}</dt>
                    <dd className="font-medium text-slate-900 tabular-nums">{form.phoneNumber}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">{c.email}</dt>
                    <dd className="font-medium text-slate-900">
                      {form.email.trim() || c.notProvided}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">{c.cityState}</dt>
                    <dd className="font-medium text-slate-900">{form.cityState}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <h5 className="border-b border-slate-200 pb-1.5 font-bold text-blue-950">
                  {c.sectionIncident}
                </h5>
                <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">{c.incidentDate}</dt>
                    <dd className="font-medium text-slate-900 tabular-nums">{form.incidentDate}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">{c.incidentTime}</dt>
                    <dd className="font-medium text-slate-900 tabular-nums">
                      {form.incidentTime.trim() || c.notProvided}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">{c.channel}</dt>
                    <dd className="font-medium text-slate-900">{form.channel}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">{c.hasFinancialLoss}</dt>
                    <dd className="font-medium text-slate-900">
                      {form.hasFinancialLoss === "yes" ? c.yesLabel : c.noLabel}
                    </dd>
                  </div>
                </dl>
              </div>

              {form.hasFinancialLoss === "yes" && (
                <div>
                  <h5 className="border-b border-slate-200 pb-1.5 font-bold text-blue-950">
                    {c.sectionFinancial}
                  </h5>
                  <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">{c.amountLostInr}</dt>
                      <dd className="font-medium text-slate-900 tabular-nums">
                        {form.amountLostInr.trim() ? `INR ${form.amountLostInr.trim()}` : c.notProvided}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">{c.transactionId}</dt>
                      <dd className="font-mono text-sm font-medium text-slate-900">
                        {form.transactionId.trim() || c.notProvided}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">{c.bankOrWallet}</dt>
                      <dd className="font-medium text-slate-900">
                        {form.bankOrWallet.trim() || c.notProvided}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">{c.suspectIdentifier}</dt>
                      <dd className="font-medium text-slate-900 break-all">
                        {form.suspectIdentifier.trim() || c.notProvided}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}

              <div>
                <h5 className="border-b border-slate-200 pb-1.5 font-bold text-blue-950">
                  {c.sectionDescription}
                </h5>
                <p className="mt-2.5 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-slate-900">
                  {form.incidentDescription}
                </p>
              </div>

              <div>
                <h5 className="border-b border-slate-200 pb-1.5 font-bold text-blue-950">
                  {c.sectionEvidence}
                </h5>
                <div className="mt-2.5 space-y-2 text-sm text-slate-700">
                  <p>
                    <span className="font-semibold text-slate-900">{evidence.scamCategory}</span> ·{" "}
                    <span>{t.detector.riskLabels[evidence.riskLevel]}</span> · <span>{evidence.analyzedAt}</span>
                  </p>
                  {evidence.imageFileName && (
                    <p>
                      {c.fieldScreenshot}: {evidence.imageFileName}
                    </p>
                  )}
                  {evidence.submittedText && (
                    <p className="rounded-xl bg-slate-50 p-3 font-mono text-xs text-slate-800 break-words">
                      {evidence.submittedText}
                    </p>
                  )}
                  {form.evidenceNotes.trim() && (
                    <p className="whitespace-pre-wrap text-slate-800">{form.evidenceNotes}</p>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                <p className="font-bold text-blue-950">{c.sectionChannels}</p>
                <p className="mt-1 leading-relaxed">{c.officialChannelNote}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="focus-ring inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-900 px-6 py-3 text-base font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer"
            >
              <Download className="h-5 w-5 text-cyan-300" aria-hidden="true" />
              <span>{c.downloadPdfButton}</span>
            </button>

            <button
              type="button"
              onClick={() => setStep("form")}
              className="focus-ring inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Edit3 className="h-4 w-4" aria-hidden="true" />
              <span>{c.backToEditButton}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
