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
    branch: isNoida ? "Nexxtechs Noida" : "Nexxtechs Delhi",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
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
        branch: isCurrentNoida ? "Nexxtechs Noida" : "Nexxtechs Delhi",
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
          branch: prev.branch || (isCurrentNoida ? "Nexxtechs Noida" : "Nexxtechs Delhi"),
          ...(e.detail.serviceName ? { course_interested: e.detail.serviceName } : {}),
        }));
      } else {
        setBannerTitle("");
        setIsWhatsApp(false);
        setEnquiryType("course");
        setForm((prev) => ({
          ...prev,
          branch: prev.branch || (isCurrentNoida ? "Nexxtechs Noida" : "Nexxtechs Delhi"),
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

  const getWhatsAppTargetPhone = () => {
    if (enquiryType === "service") return "917987059430";
    const selectedBranch = (form.branch || "").toLowerCase();
    if (selectedBranch.includes("noida")) return "917987059430";
    if (selectedBranch.includes("delhi")) return "919217179762";
    return location.pathname.includes("noida") ? "917987059430" : "919217179762";
  };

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

    const waPhone = getWhatsAppTargetPhone();
    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      if (isWhatsApp || enquiryType === "service") {
        const offerText = bannerTitle ? `%0AOffer: ${encodeURIComponent(bannerTitle)}` : "";
        const msg =
          enquiryType === "service"
            ? `New Service Lead:%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(phoneVal.fullPhone)}%0AService: ${encodeURIComponent(
                form.course_interested
              )}${offerText}`
            : `New Enquiry Lead (Popup):%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(phoneVal.fullPhone)}%0ACourse: ${encodeURIComponent(
                form.course_interested
              )}%0ABranch: ${encodeURIComponent(form.branch)}${offerText}`;
        window.open(`https://wa.me/${waPhone}?text=${msg}`, "_blank", "noopener,noreferrer");
      }
      refreshMathProblem();
      setTimeout(() => setOpen(false), 3000);
    }, 300);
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
          <div className="text-center py-6 sm:py-8">
            <div className="w-16 h-16 rounded-full bg-[#F4FCE3] flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-[#84CC16]" />
            </div>
            <h4 className="text-xl font-bold text-[#111827] dark:text-white mb-2">Thank You!</h4>
            <p className="text-sm text-[#4B5563] dark:text-gray-400">Our counseling team will contact you shortly.</p>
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
                    {["Nexxtechs Delhi", "Nexxtechs Noida"].map((branch) => (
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
