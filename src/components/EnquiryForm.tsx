import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Send, Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import MathCaptcha, { useMathCaptcha } from "./common/MathCaptcha";
import PhoneInputWithCountry, { validatePhone } from "./common/PhoneInputWithCountry";
import WhatsAppIcon from "./WhatsAppIcon";
import { WHATSAPP_DISPLAY, buildWhatsAppDirectUrl, buildWhatsAppEnquiryUrl, openWhatsAppUrl } from "@/lib/whatsapp";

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

interface EnquiryFormProps {
  titleText?: string;
  highlightText?: string;
  addressLink?: string;
  defaultBranch?: string;
  className?: string;
  buttonText?: string;
}

export default function EnquiryForm({
  titleText = "Start Your",
  highlightText = "Journey",
  addressLink = "https://www.google.com/maps/search/B-54+Krishna+Park+Vikaspuri+New+Delhi+110018",
  defaultBranch = "Demo Delhi",
  className = "pt-16 md:pt-24 pb-6 md:pb-8 bg-transparent",
  buttonText = "Submit Enquiry",
}: EnquiryFormProps) {
  const [form, setForm] = useState({ name: "", phone: "", course_interested: "", branch: defaultBranch });
  const [countryCode, setCountryCode] = useState("+91");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [waUrl, setWaUrl] = useState("");
  const [error, setError] = useState("");
  const location = useLocation();
  const isNoidaContext =
    location.pathname.includes("noida") ||
    location.pathname.startsWith("/services") ||
    location.search.includes("branch=noida");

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
    if (!form.name || !form.phone || !form.course_interested || !form.branch) {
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
      subject: `${buttonText} - ${form.branch}`,
      extraFields: [{ label: "Preferred Branch", value: form.branch }],
    });
    openWhatsAppUrl(url);
    setWaUrl(url);
    setLoading(false);
    setSubmitted(true);
    setForm({ name: "", phone: "", course_interested: "", branch: defaultBranch });
    refreshMathProblem();
  };

  return (
    <section id="enquiry" className={className} data-testid="enquiry-section">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16 md:mb-24">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#84CC16]/10 text-[#65A30D] dark:text-[#84CC16] text-xs font-bold tracking-[0.2em] uppercase mb-4 border border-[#84CC16]/20">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl tracking-tight font-extrabold text-[#111827] dark:text-white mb-6">
            {titleText} <span className="text-[#84CC16]">{highlightText}</span>
          </h2>
          <p className="text-lg md:text-xl text-[#4B5563] dark:text-gray-400 max-w-2xl mx-auto font-medium">
            Fill in your details and our counselor will reach out within 24 hours
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="bg-white dark:bg-[#151515] border border-gray-200 dark:border-white/5 rounded-[32px] p-8 md:p-12 relative overflow-hidden group shadow-2xl dark:shadow-none flex flex-col justify-center">
            <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-[#84CC16] rounded-full blur-[100px] opacity-0 group-hover:opacity-10 transition-opacity duration-1000 pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#84CC16]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative z-10">
              {submitted ? (
                <div className="text-center py-10 space-y-5" data-testid="enquiry-success">
                  <div className="w-20 h-20 rounded-full bg-[#25D366]/15 flex items-center justify-center mx-auto">
                    <CheckCircle size={40} className="text-[#25D366]" />
                  </div>
                  <h3 className="text-3xl font-extrabold text-[#111827] dark:text-white tracking-tight">WhatsApp Message Ready</h3>
                  <p className="text-[#4B5563] dark:text-gray-400 text-base font-medium max-w-md mx-auto">
                    We&apos;ve prepared your enquiry for <span className="font-bold text-[#111827] dark:text-white">{WHATSAPP_DISPLAY}</span>. Review your message and tap Send in WhatsApp.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold rounded-full px-8 py-4 text-base transition-transform hover:-translate-y-1 shadow-lg shadow-[#25D366]/25"
                    >
                      <WhatsAppIcon className="w-5 h-5" />
                      Open WhatsApp
                    </a>
                    <Button
                      onClick={() => setSubmitted(false)}
                      variant="outline"
                      className="w-full sm:w-auto rounded-full px-8 py-6 font-bold"
                      data-testid="submit-another-btn"
                    >
                      Submit Another Enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="enquiry-form">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#4B5563] dark:text-gray-400 mb-2.5">
                      Full Name
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-2xl border-gray-200 bg-gray-50 dark:bg-[#1A1A1A] dark:border-transparent dark:text-white px-5 py-4 focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all text-base"
                      data-testid="enquiry-name-input"
                    />
                  </div>
                  <PhoneInputWithCountry
                    phone={form.phone}
                    onChangePhone={(val) => setForm({ ...form, phone: val })}
                    countryCode={countryCode}
                    onChangeCountryCode={setCountryCode}
                  />
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#4B5563] dark:text-gray-400 mb-2.5">
                      Course Interested
                    </label>
                    <Select value={form.course_interested} onValueChange={(val) => setForm({ ...form, course_interested: val })}>
                      <SelectTrigger
                        aria-label="Course Interested"
                        title="Course Interested"
                        className="rounded-2xl border-gray-200 bg-gray-50 dark:bg-[#1A1A1A] dark:border-transparent dark:text-white px-5 py-4 focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all text-base h-auto"
                        data-testid="enquiry-course-select"
                      >
                        <span className="sr-only">Course Interested</span>
                        <SelectValue placeholder="Select a course" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-[#1A1A1A] dark:border-white/10 rounded-xl">
                        {COURSE_OPTIONS.map((course) => (
                          <SelectItem key={course} value={course} className="py-3 rounded-lg cursor-pointer">
                            {course}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#4B5563] dark:text-gray-400 mb-2.5">
                      Institute Branch
                    </label>
                    <Select value={form.branch} onValueChange={(val) => setForm({ ...form, branch: val })}>
                      <SelectTrigger
                        aria-label="Institute Branch"
                        title="Institute Branch"
                        className="rounded-2xl border-gray-200 bg-gray-50 dark:bg-[#1A1A1A] dark:border-transparent dark:text-white px-5 py-4 focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all text-base h-auto"
                        data-testid="enquiry-branch-select"
                      >
                        <span className="sr-only">Institute Branch</span>
                        <SelectValue placeholder="Select a branch" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-[#1A1A1A] dark:border-white/10 rounded-xl">
                        {["Demo Delhi", "Demo Noida"].map((branch) => (
                          <SelectItem key={branch} value={branch} className="py-3 rounded-lg cursor-pointer">
                            {branch}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <MathCaptcha
                    problem={mathProblem}
                    value={mathAnswer}
                    onChange={setMathAnswer}
                    error={mathError}
                    onRefresh={refreshMathProblem}
                  />
                  {error && (
                    <p className="text-red-500 text-sm font-medium bg-red-500/10 p-3 rounded-lg" data-testid="enquiry-error">
                      {error}
                    </p>
                  )}
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#84CC16] text-black font-extrabold rounded-2xl py-7 text-lg hover:bg-[#65A30D] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(132,204,22,0.4)] disabled:opacity-50 mt-4"
                    data-testid="enquiry-submit-btn"
                  >
                    {loading ? "Submitting..." : buttonText}
                    <Send size={20} className="ml-3" />
                  </Button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-8 lg:pt-4" id="contact">
            <div>
              <h3 className="text-3xl font-extrabold text-[#111827] dark:text-white mb-4 tracking-tight">Contact Information</h3>
              <p className="text-[#4B5563] dark:text-gray-400 text-lg leading-relaxed mb-8 max-w-md">
                Have questions? Reach out to us directly or fill out the form, and our experts will guide you to the perfect roadmap.
              </p>
            </div>

            <div className="space-y-5">
              <a
                href={buildWhatsAppDirectUrl("Hello Demo! I would like to enquire about your courses and training programs.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 p-6 bg-white dark:bg-[#151515] border border-gray-200 dark:border-white/5 rounded-[24px] hover:border-[#25D366]/60 hover:shadow-2xl hover:shadow-[#25D366]/10 hover:-translate-y-1 transition-all duration-500 cursor-pointer group relative overflow-hidden"
                data-testid="contact-whatsapp"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-[#25D366] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-14 h-14 rounded-2xl bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center group-hover:bg-[#25D366] transition-colors duration-500 shadow-inner">
                  <WhatsAppIcon className="w-6 h-6 text-[#25D366] group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <div className="font-bold text-[#111827] dark:text-white text-base group-hover:text-[#25D366] transition-colors tracking-wide">
                    Chat on WhatsApp
                  </div>
                  <div className="text-[#4B5563] dark:text-gray-400 text-sm font-medium mt-1">
                    {WHATSAPP_DISPLAY}
                  </div>
                </div>
              </a>

              <a
                href={isNoidaContext ? "tel:+917987059430" : "tel:+919217179762"}
                className="flex items-center gap-5 p-6 bg-white dark:bg-[#151515] border border-gray-200 dark:border-white/5 rounded-[24px] hover:border-[#84CC16]/50 hover:shadow-2xl hover:shadow-[#84CC16]/10 hover:-translate-y-1 transition-all duration-500 cursor-pointer group relative overflow-hidden"
                data-testid="contact-phone"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-[#84CC16] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-14 h-14 rounded-2xl bg-[#F4FCE3] dark:bg-[#1A1A1A] border border-[#84CC16]/20 dark:border-transparent flex items-center justify-center group-hover:bg-[#84CC16] transition-colors duration-500 shadow-inner">
                  <Phone size={24} className="text-[#84CC16] group-hover:text-black transition-colors duration-500" />
                </div>
                <div>
                  <div className="font-bold text-[#111827] dark:text-white text-base group-hover:text-[#84CC16] transition-colors tracking-wide">
                    Call With Counselors
                  </div>
                  <div className="text-[#4B5563] dark:text-gray-400 text-sm font-medium mt-1">
                    {isNoidaContext ? "+91 7987059430" : "+91 9217179762"}
                  </div>
                </div>
              </a>

              <a
                href="mailto:info@demo.com"
                className="flex items-center gap-5 p-6 bg-white dark:bg-[#151515] border border-gray-200 dark:border-white/5 rounded-[24px] hover:border-[#84CC16]/50 hover:shadow-2xl hover:shadow-[#84CC16]/10 hover:-translate-y-1 transition-all duration-500 cursor-pointer group relative overflow-hidden"
                data-testid="contact-email"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-[#84CC16] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-14 h-14 rounded-2xl bg-[#F4FCE3] dark:bg-[#1A1A1A] border border-[#84CC16]/20 dark:border-transparent flex items-center justify-center group-hover:bg-[#84CC16] transition-colors duration-500 shadow-inner">
                  <Mail size={24} className="text-[#84CC16] group-hover:text-black transition-colors duration-500" />
                </div>
                <div>
                  <div className="font-bold text-[#111827] dark:text-white text-base group-hover:text-[#84CC16] transition-colors tracking-wide">
                    Email Us
                  </div>
                  <div className="text-[#4B5563] dark:text-gray-400 text-sm font-medium mt-1">info@demo.com</div>
                </div>
              </a>

              <a
                href={isNoidaContext ? "https://www.google.com/maps/search/B-136+Sector+2+Noida" : addressLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 p-6 bg-white dark:bg-[#151515] border border-gray-200 dark:border-white/5 rounded-[24px] hover:border-[#84CC16]/50 hover:shadow-2xl hover:shadow-[#84CC16]/10 hover:-translate-y-1 transition-all duration-500 cursor-pointer group relative overflow-hidden"
                data-testid="contact-address"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-[#84CC16] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-14 h-14 rounded-2xl bg-[#F4FCE3] dark:bg-[#1A1A1A] border border-[#84CC16]/20 dark:border-transparent flex items-center justify-center shrink-0 group-hover:bg-[#84CC16] transition-colors duration-500 shadow-inner">
                  <MapPin size={24} className="text-[#84CC16] group-hover:text-black transition-colors duration-500" />
                </div>
                <div>
                  <div className="font-bold text-[#111827] dark:text-white text-base group-hover:text-[#84CC16] transition-colors tracking-wide">
                    Visit Our Institute
                  </div>
                  <div className="text-[#4B5563] dark:text-gray-400 text-sm font-medium mt-2 space-y-2 leading-relaxed">
                    {isNoidaContext ? (
                      <div>
                        <strong className="text-[#111827] dark:text-white">Noida:</strong>
                        <br />
                        B-136 Upper, Ground floor, B Block, Sector 2, Noida, UP 201301
                      </div>
                    ) : (
                      <>
                        <div>
                          <strong className="text-[#111827] dark:text-white">Delhi:</strong>
                          <br />
                          B-54 Krishna Park, Vikaspuri, New Delhi - 110018
                        </div>
                        <div>
                          <strong className="text-[#111827] dark:text-white">Noida:</strong>
                          <br />
                          B-136 Upper, Ground floor, B Block, Sector 2, Noida, UP 201301
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
