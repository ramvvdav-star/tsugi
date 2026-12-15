import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import MathCaptcha, { useMathCaptcha } from "./common/MathCaptcha";
import PhoneInputWithCountry, { validatePhone } from "./common/PhoneInputWithCountry";
import WhatsAppIcon from "./WhatsAppIcon";
import { WHATSAPP_DISPLAY, buildWhatsAppEnquiryUrl, openWhatsAppUrl } from "@/lib/whatsapp";

const COURSE_OPTIONS = [
  "Data Science",
  "Data Analytics",
  "Full Stack AI",
  "Web Dev with Gen AI",
  "Python Full Stack with Gen AI",
  "DevOps with AWS",
  "Diploma in Cloud Computing",
  "Diploma in Cyber Security",
  "Data Structures and Algorithm",
  "Web Development + DevOps",
  "Cyber Security",
  "AI & GenAI",
  "Digital Marketing",
  "UI/UX Design",
  "Java Full Stack",
  "DSA with Java",
  "Graphic Design",
  "SAP Masterclass",
];

const SERVICE_OPTIONS = [
  "AI Consulting",
  "RAG Development",
  "AI Agents",
  "Web Development",
  "Mobile Apps",
  "SaaS Development",
  "Cloud Services",
  "DevOps & CI/CD",
  "Vulnerability Assessment",
  "Social Media Marketing",
  "Performance Marketing",
  "UI/UX Design",
];

export default function PopupEnquiry() {
  const location = useLocation();
  const isNoida = location.pathname.includes("noida");
  const [open, setOpen] = useState(false);
  const [countryCode, setCountryCode] = useState("+91");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course_interested: "",
    branch: isNoida ? "Demo Noida" : "Demo Delhi",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [waUrl, setWaUrl] = useState("");
  const [error, setError] = useState("");
  const [bannerTitle, setBannerTitle] = useState("");
  const [isWhatsApp, setIsWhatsApp] = useState(false);
  const [enquiryType, setEnquiryType] = useState<"course" | "service">("course");

  const {
    problem: mathProblem,
    userAnswer: mathAnswer,
    setUserAnswer: setMathAnswer,
    error: mathError,
    refreshProblem: refreshMathProblem,
    validateCaptcha,
  } = useMathCaptcha();

  useEffect(() => {
    if (!open && !submitted) {
      const isCurrentNoida = location.pathname.includes("noida");
      setForm((prev) => ({
        ...prev,
        branch: isCurrentNoida ? "Demo Noida" : "Demo Delhi",
      }));
    }
  }, [location.pathname, open, submitted]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    try {
      const alreadyShown = sessionStorage.getItem("popup_enquiry_auto_shown");
      if (!alreadyShown && !window.location.pathname.includes("/services") && !submitted) {
        timer = setTimeout(() => {
          sessionStorage.setItem("popup_enquiry_auto_shown", "true");
          setOpen(true);
        }, 15000);
      }
    } catch {
      // ignore storage errors
    }

    const handleOpenPopup = (evt: Event) => {
      const e = evt as CustomEvent<{ bannerTitle?: string; isWhatsApp?: boolean; type?: "course" | "service"; serviceName?: string }>;
      try {
        sessionStorage.setItem("popup_enquiry_auto_shown", "true");
      } catch {}
      const isCurrentNoida = window.location.pathname.includes("noida");
      setSubmitted(false);
      setError("");
      if (e && e.detail) {
        setBannerTitle(e.detail.bannerTitle || "");
        setIsWhatsApp(!!e.detail.isWhatsApp);
        setEnquiryType(e.detail.type || "course");
        setForm((prev) => ({
          ...prev,
          branch: prev.branch || (isCurrentNoida ? "Demo Noida" : "Demo Delhi"),
          ...(e.detail.serviceName ? { course_interested: e.detail.serviceName } : {}),
        }));
      } else {
        setBannerTitle("");
        setIsWhatsApp(false);
        setEnquiryType("course");
        setForm((prev) => ({
          ...prev,
          branch: prev.branch || (isCurrentNoida ? "Demo Noida" : "Demo Delhi"),
        }));
      }
      setOpen(true);
    };

    window.addEventListener("openPopupEnquiry", handleOpenPopup);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("openPopupEnquiry", handleOpenPopup);
    };
  }, [submitted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.course_interested || (enquiryType !== "service" && !form.branch)) {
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
    if (!validateCaptcha()) {
      return;
    }

    setError("");
    setLoading(true);

    const url = buildWhatsAppEnquiryUrl({
      name: form.name,
      phone: phoneVal.fullPhone,
      interestedIn: form.course_interested,
      subject:
        enquiryType === "service"
          ? "Service Quick Enquiry"
          : `Course Enquiry - ${form.branch}`,
      extraFields: [
        ...(enquiryType !== "service" ? [{ label: "Preferred Branch", value: form.branch }] : []),
        ...(bannerTitle ? [{ label: "Offer / Banner", value: bannerTitle }] : []),
      ],
    });
    openWhatsAppUrl(url);
    setWaUrl(url);
    setLoading(false);
    setSubmitted(true);
    refreshMathProblem();
  };

  const options = enquiryType === "service" ? SERVICE_OPTIONS : COURSE_OPTIONS;

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) {
          setSubmitted(false);
          setError("");
          try {
            sessionStorage.setItem("popup_enquiry_auto_shown", "true");
          } catch {}
        }
      }}
    >
      <DialogContent className="w-[92vw] sm:w-full sm:max-w-[480px] max-h-[90dvh] sm:max-h-[88dvh] overflow-y-auto overflow-x-hidden bg-white dark:bg-[#1a1d27] border border-gray-100 dark:border-white/5 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl overscroll-contain">
        <DialogHeader className="mb-1 sm:mb-2 pr-7 sm:pr-8 text-left">
          <DialogTitle className="text-xl sm:text-2xl md:text-3xl font-black text-[#111827] dark:text-white leading-tight">
            {enquiryType === "service" ? (
              <>
                Service <span className="text-[#84CC16]">Quick Enquiry</span>
              </>
            ) : (
              <>
                Kickstart Your <span className="text-[#84CC16]">Career</span>
              </>
            )}
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-[#4B5563] dark:text-gray-400 mt-1 leading-snug">
            {enquiryType === "service"
              ? "Let us know how we can help your business grow with our technical expertise."
              : "Tell us what you want to learn, and our tech counselors will guide you."}
          </DialogDescription>
        </DialogHeader>

        {submitted && !error ? (
          <div className="text-center py-6 sm:py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#25D366]/15 flex items-center justify-center mx-auto">
              <CheckCircle size={32} className="text-[#25D366]" />
            </div>
            <h4 className="text-xl font-bold text-[#111827] dark:text-white">WhatsApp Message Ready</h4>
            <p className="text-sm text-[#4B5563] dark:text-gray-400">
              Review your pre-filled enquiry for <span className="font-semibold text-[#111827] dark:text-white">{WHATSAPP_DISPLAY}</span> and tap Send in WhatsApp.
            </p>
            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold rounded-full py-3.5 text-sm transition-colors shadow-md"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Open WhatsApp
              </a>
              <Button
                type="button"
                variant="outline"
                onClick={() => setSubmitted(false)}
                className="w-full rounded-full py-2.5 text-xs"
              >
                Submit Another
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4B5563] dark:text-gray-300 mb-1.5">
                Full Name *
              </label>
              <Input
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="h-11 rounded-xl border-gray-200 bg-[#F9FAFB] dark:bg-[#0f1117] dark:border-gray-700 dark:text-white px-4 py-2.5 text-sm focus:border-[#84CC16]"
              />
            </div>

            <PhoneInputWithCountry
              phone={form.phone}
              onChangePhone={(val) => setForm({ ...form, phone: val })}
              countryCode={countryCode}
              onChangeCountryCode={setCountryCode}
            />

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4B5563] dark:text-gray-300 mb-1.5">
                {enquiryType === "service" ? "Service Interested *" : "Course Interested *"}
              </label>
              <Select value={form.course_interested} onValueChange={(val) => setForm({ ...form, course_interested: val })}>
                <SelectTrigger className="h-11 rounded-xl border-gray-200 bg-[#F9FAFB] dark:bg-[#0f1117] dark:border-gray-700 dark:text-white px-4 py-2.5 text-sm">
                  <SelectValue placeholder={enquiryType === "service" ? "Select a service" : "Select a course"} />
                </SelectTrigger>
                <SelectContent>
                  {options.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {enquiryType !== "service" && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4B5563] dark:text-gray-300 mb-1.5">
                  Institute Branch *
                </label>
                <Select value={form.branch} onValueChange={(val) => setForm({ ...form, branch: val })}>
                  <SelectTrigger className="h-11 rounded-xl border-gray-200 bg-[#F9FAFB] dark:bg-[#0f1117] dark:border-gray-700 dark:text-white px-4 py-2.5 text-sm">
                    <SelectValue placeholder="Select a branch" />
                  </SelectTrigger>
                  <SelectContent>
                    {["Demo Delhi", "Demo Noida"].map((branch) => (
                      <SelectItem key={branch} value={branch}>
                        {branch}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <MathCaptcha
              problem={mathProblem}
              value={mathAnswer}
              onChange={setMathAnswer}
              error={mathError}
              onRefresh={refreshMathProblem}
            />

            {error && <p className="text-red-500 text-xs font-medium">{error}</p>}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#84CC16] text-black font-bold rounded-xl py-5 text-sm sm:text-base hover:bg-[#65A30D] transition-all"
            >
              {loading ? "Submitting..." : isWhatsApp ? "Continue on WhatsApp" : "Book Free Demo"}
              <Send size={16} className="ml-2" />
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
