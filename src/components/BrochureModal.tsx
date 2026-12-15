import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { createPortal } from "react-dom";
import { X, FileText, MessageCircle, CheckCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import MathCaptcha, { useMathCaptcha } from "./common/MathCaptcha";
import PhoneInputWithCountry, { validatePhone } from "./common/PhoneInputWithCountry";
import WhatsAppIcon from "./WhatsAppIcon";
import { WHATSAPP_DISPLAY, buildWhatsAppEnquiryUrl, openWhatsAppUrl } from "@/lib/whatsapp";

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseName: string;
  brochureUrl?: string;
}

export default function BrochureModal({ isOpen, onClose, courseName, brochureUrl }: BrochureModalProps) {
  const location = useLocation();
  const isNoida = location.pathname.includes("noida");
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [countryCode, setCountryCode] = useState("+91");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [waLink, setWaLink] = useState("");

  const {
    problem: mathProblem,
    userAnswer: mathAnswer,
    setUserAnswer: setMathAnswer,
    error: mathError,
    refreshProblem: refreshMathProblem,
    validateCaptcha,
  } = useMathCaptcha();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email) {
      setError("Please fill all required fields");
      return;
    }
    if (!/^[A-Za-z\s]+$/.test(form.name)) {
      setError("Name should only contain letters");
      return;
    }
    const phoneVal = validatePhone(form.phone, countryCode);
    if (!phoneVal.isValid) {
      setError(phoneVal.error);
      return;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError("Please enter a valid email");
      return;
    }
    if (!validateCaptcha()) {
      return;
    }

    setError("");
    setLoading(true);
    const branchName = isNoida ? "Demo Noida" : "Demo Delhi";
    const url = buildWhatsAppEnquiryUrl({
      name: form.name,
      phone: phoneVal.fullPhone,
      email: form.email,
      interestedIn: courseName,
      subject: `Brochure & Fee Details - ${branchName}`,
      extraFields: [{ label: "Preferred Branch", value: branchName }],
    });
    openWhatsAppUrl(url);
    setLoading(false);
    setWaLink(url);
    setForm({ name: "", phone: "", email: "" });
    refreshMathProblem();
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setWaLink("");
      setError("");
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4" data-testid="brochure-modal">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-0" onClick={onClose} />
      <div className="relative w-full max-w-md">
        <div className="absolute -inset-1 bg-gradient-to-r from-[#84CC16] to-[#65A30D] rounded-3xl blur opacity-20 animate-pulse" />
        <div className="relative z-10 bg-white/95 dark:bg-[#1a1d27]/90 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl shadow-2xl p-8">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
            data-testid="brochure-modal-close"
            aria-label="Close modal"
          >
            <X size={20} className="text-gray-500 dark:text-gray-400" />
          </button>

          {waLink ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F4FCE3] flex items-center justify-center mx-auto">
                <CheckCircle size={32} className="text-[#84CC16]" />
              </div>
              <h3 className="font-bold text-[#111827] dark:text-white text-xl">WhatsApp Message Ready</h3>
              <p className="text-sm text-[#4B5563] dark:text-gray-400">
                Review your brochure request for {courseName} to <span className="font-semibold text-[#111827] dark:text-white">{WHATSAPP_DISPLAY}</span> and tap Send in WhatsApp, or view the brochure below.
              </p>
              <div className="flex flex-col gap-3 pt-2">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-semibold rounded-full py-3.5 text-sm hover:bg-[#1ebe5d] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Open WhatsApp
                </a>
                {brochureUrl && (
                  <a
                    href={brochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full border border-[#84CC16] text-[#111827] dark:text-white font-semibold rounded-full py-3 text-sm hover:bg-[#84CC16]/10 transition-colors"
                  >
                    <ExternalLink size={16} />
                    Open Course Brochure
                  </a>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#F4FCE3] flex items-center justify-center">
                  <FileText size={24} className="text-[#84CC16]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#111827] dark:text-white text-lg">Get Details on WhatsApp</h3>
                  <p className="text-sm text-[#4B5563] dark:text-gray-400">{courseName}</p>
                </div>
              </div>

              <p className="text-sm text-[#4B5563] dark:text-gray-400 mb-5">
                Fill in your details to get the course brochure with syllabus, fees, and batch details on WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4" data-testid="brochure-form">
                <div>
                  <label className="block text-sm font-medium text-[#111827] dark:text-gray-300 mb-1.5">Full Name</label>
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="rounded-xl border-gray-200/80 dark:border-gray-700 bg-[#F9FAFB]/80 dark:bg-[#0f1117]/80 text-[#111827] dark:text-white px-4 py-3 focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all"
                    data-testid="brochure-name-input"
                  />
                </div>
                <PhoneInputWithCountry
                  phone={form.phone}
                  onChangePhone={(val) => setForm({ ...form, phone: val })}
                  countryCode={countryCode}
                  onChangeCountryCode={setCountryCode}
                />
                <div>
                  <label className="block text-sm font-medium text-[#111827] dark:text-gray-300 mb-1.5">Email Address</label>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="rounded-xl border-gray-200/80 dark:border-gray-700 bg-[#F9FAFB]/80 dark:bg-[#0f1117]/80 text-[#111827] dark:text-white px-4 py-3 focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all"
                    data-testid="brochure-email-input"
                  />
                </div>
                <MathCaptcha
                  problem={mathProblem}
                  value={mathAnswer}
                  onChange={setMathAnswer}
                  error={mathError}
                  onRefresh={refreshMathProblem}
                />
                {error && (
                  <p className="text-red-500 text-sm" data-testid="brochure-error">
                    {error}
                  </p>
                )}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#84CC16] text-black font-semibold rounded-full py-6 text-base hover:bg-[#65A30D] transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50"
                  data-testid="brochure-submit-btn"
                >
                  {loading ? "Processing..." : "Get on WhatsApp"}
                  <MessageCircle size={16} className="ml-2" />
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
