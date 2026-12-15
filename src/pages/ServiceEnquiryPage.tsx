import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, CheckCircle2, Shield } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import SEOHead from "@/components/SEOHead";
import MathCaptcha, { useMathCaptcha } from "@/components/common/MathCaptcha";
import PhoneInputWithCountry, { validatePhone } from "@/components/common/PhoneInputWithCountry";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { WHATSAPP_DISPLAY, buildWhatsAppDirectUrl, buildWhatsAppEnquiryUrl, openWhatsAppUrl } from "@/lib/whatsapp";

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
  "Custom Enterprise Solution",
];

const ServiceEnquiryPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: SERVICE_OPTIONS[0],
    message: "",
  });
  const [countryCode, setCountryCode] = useState("+91");
  const [submitted, setSubmitted] = useState(false);
  const [waUrl, setWaUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    problem: mathProblem,
    userAnswer: mathAnswer,
    setUserAnswer: setMathAnswer,
    error: mathError,
    refreshProblem: refreshMathProblem,
    validateCaptcha,
  } = useMathCaptcha();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      setError("Please fill all required fields");
      return;
    }
    if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      setError("Name should only contain letters");
      return;
    }
    const phoneVal = validatePhone(formData.phone, countryCode);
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
      name: formData.name,
      phone: phoneVal.fullPhone,
      email: formData.email,
      interestedIn: formData.service,
      subject: `Service Enquiry - ${formData.service}`,
      message: formData.message,
    });
    openWhatsAppUrl(url);
    setWaUrl(url);
    setSubmitted(true);
    setLoading(false);
    refreshMathProblem();
  };

  return (
    <PageTransition>
      <SEOHead
        title="Service Enquiry & Solutions Consultation | Demo Noida"
        description="Ready to start your next enterprise AI, web, cloud, or digital marketing project? Get in touch with Demo Noida technical experts today."
        canonical="/service-enquiry"
      />

      <div className="bg-transparent text-gray-900 dark:text-slate-100 min-h-screen pt-4 pb-20 transition-colors duration-300">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 text-center pt-8 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-3 max-w-3xl mx-auto"
          >
            <span className="px-3.5 py-1 rounded-full bg-[#84CC16]/10 text-[#84CC16] text-xs font-mono font-bold uppercase tracking-wider border border-[#84CC16]/30">
              GET IN TOUCH
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
              Service <span className="text-[#84CC16]">Enquiry</span>
            </h1>
            <p className="text-base md:text-lg text-gray-600 dark:text-slate-300 font-medium">
              Fill in your details and our lead solution architects in Noida will reach out to
              discuss your project requirements within 24 hours.
            </p>
          </motion.div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-7 bg-white dark:bg-[#0B1120] border-2 border-gray-200 dark:border-slate-800 p-6 md:p-10 rounded-2xl shadow-xl relative overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br from-[#84CC16]/20 to-transparent rounded-full blur-xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-gray-200 dark:border-slate-800/80 pb-4 mb-6 relative z-10">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Submit Project Requirements
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-slate-400 font-medium mt-1">
                    No commitment required. Fast technical feedback &amp; scope estimate.
                  </p>
                </div>
                <span className="px-3 py-1 bg-[#84CC16]/15 text-[#84CC16] text-xs font-mono font-bold uppercase rounded-full border border-[#84CC16]/30">
                  DIRECT NOIDA DESK
                </span>
              </div>

              {submitted ? (
                <div className="bg-[#25D366]/10 border border-[#25D366]/40 p-8 rounded-2xl text-center space-y-4 relative z-10">
                  <CheckCircle2 className="w-14 h-14 text-[#25D366] mx-auto" />
                  <h4 className="font-bold text-gray-900 dark:text-white text-xl">
                    WhatsApp Message Ready
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-slate-300 max-w-md mx-auto">
                    We&apos;ve opened WhatsApp with your project enquiry for{" "}
                    <span className="font-semibold text-gray-900 dark:text-white">{WHATSAPP_DISPLAY}</span>.
                    Review the details and tap Send in WhatsApp.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      Open WhatsApp
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-[#84CC16] underline font-bold px-4 py-2 hover:text-[#65A30D] cursor-pointer"
                    >
                      Submit Another Service Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                  <div>
                    <label className="block text-xs font-mono font-bold text-gray-700 dark:text-slate-300 mb-1.5 uppercase">
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full bg-gray-50 dark:bg-[#070C17] border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <PhoneInputWithCountry
                        label="PHONE / WHATSAPP NUMBER"
                        countryCode={countryCode}
                        onChangeCountryCode={(code) => setCountryCode(code)}
                        phone={formData.phone}
                        onChangePhone={(num) => setFormData({ ...formData, phone: num })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-bold text-gray-700 dark:text-slate-300 mb-1.5 uppercase">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="w-full bg-gray-50 dark:bg-[#070C17] border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-gray-700 dark:text-slate-300 mb-1.5 uppercase">
                      SERVICE INTERESTED *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-gray-50 dark:bg-[#070C17] border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all cursor-pointer"
                    >
                      {SERVICE_OPTIONS.map((srv, idx) => (
                        <option
                          key={idx}
                          value={srv}
                          className="bg-white dark:bg-[#0B1120] text-gray-900 dark:text-white py-2"
                        >
                          {srv}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-gray-700 dark:text-slate-300 mb-1.5 uppercase">
                      PROJECT REQUIREMENTS / SCOPE
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Briefly describe your objectives, technology preferences, timeline, or scope..."
                      className="w-full bg-gray-50 dark:bg-[#070C17] border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all resize-none"
                    />
                  </div>

                  <MathCaptcha
                    problem={mathProblem}
                    value={mathAnswer}
                    onChange={setMathAnswer}
                    onRefresh={refreshMathProblem}
                    error={mathError}
                  />

                  {error && (
                    <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 text-xs font-medium text-center">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#84CC16] hover:bg-[#65A30D] text-black font-bold py-4 rounded-xl text-sm tracking-wider uppercase inline-flex items-center justify-center transition-all shadow-lg shadow-[#84CC16]/20 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {loading ? "Submitting..." : "Submit Service Enquiry"}
                  </button>
                </form>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="lg:col-span-5 space-y-6"
            >
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Contact Information
                </h3>
                <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed font-medium">
                  Have urgent queries about our enterprise solutions? Connect directly with our lead
                  architects at our Noida tech office.
                </p>
              </div>

              <div className="bg-white dark:bg-[#0B1120] border border-gray-200 dark:border-slate-800 p-6 rounded-2xl flex items-start space-x-4 shadow-sm hover:border-[#25D366] transition-colors group">
                <div className="p-3 bg-[#25D366]/15 text-[#25D366] rounded-xl border border-[#25D366]/30 group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                  <WhatsAppIcon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                    WhatsApp Solutions Desk
                  </h4>
                  <a
                    href={buildWhatsAppDirectUrl("Hello Demo Team, I would like to discuss an IT or AI service requirement.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-bold text-[#25D366] hover:underline block mt-0.5 font-mono"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                  <span className="text-xs text-gray-500 dark:text-slate-400 font-medium">
                    Instant architecture &amp; scope estimation chat
                  </span>
                </div>
              </div>

              <div className="bg-white dark:bg-[#0B1120] border border-gray-200 dark:border-slate-800 p-6 rounded-2xl flex items-start space-x-4 shadow-sm hover:border-[#84CC16] transition-colors group">
                <div className="p-3 bg-[#84CC16]/10 text-[#84CC16] rounded-xl border border-[#84CC16]/20 group-hover:bg-[#84CC16] group-hover:text-black transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                    Call With Solutions Desk
                  </h4>
                  <a
                    href="tel:+917987059430"
                    className="text-base font-bold text-[#84CC16] hover:underline block mt-0.5 font-mono"
                  >
                    +91 7987059430
                  </a>
                  <span className="text-xs text-gray-500 dark:text-slate-400 font-medium">
                    Available Mon - Sat (9 AM - 7 PM IST)
                  </span>
                </div>
              </div>

              <div className="bg-white dark:bg-[#0B1120] border border-gray-200 dark:border-slate-800 p-6 rounded-2xl flex items-start space-x-4 shadow-sm hover:border-[#84CC16] transition-colors group">
                <div className="p-3 bg-[#84CC16]/10 text-[#84CC16] rounded-xl border border-[#84CC16]/20 group-hover:bg-[#84CC16] group-hover:text-black transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                    Email Us
                  </h4>
                  <a
                    href="mailto:info@demo.com"
                    className="text-base font-bold text-[#84CC16] hover:underline block mt-0.5 font-mono"
                  >
                    info@demo.com
                  </a>
                  <span className="text-xs text-gray-500 dark:text-slate-400 font-medium">
                    For RFPs, proposal docs &amp; partner inquiries
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white via-gray-50 to-[#84CC16]/5 dark:from-[#0B1120] dark:via-[#0B1120] dark:to-[#84CC16]/10 border-2 border-gray-200 dark:border-slate-800 p-6 rounded-2xl flex items-start space-x-4 shadow-md border-l-4 border-l-[#84CC16]">
                <div className="p-3 bg-[#84CC16]/10 text-[#84CC16] rounded-xl border border-[#84CC16]/30">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center">
                    Visit Our Noida Office
                    <span className="ml-2 px-2 py-0.5 bg-[#84CC16]/20 text-[#84CC16] text-[10px] font-mono font-bold rounded">
                      NOIDA SECTOR 2
                    </span>
                  </h4>
                  <p className="text-sm text-gray-700 dark:text-slate-300 font-medium leading-relaxed pt-1">
                    B-136 Upper, Ground floor, Sector 2, Noida, Uttar Pradesh 201301
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-[#070C17] border border-gray-200 dark:border-slate-800 p-5 rounded-2xl space-y-2">
                <div className="flex items-center text-xs font-bold text-gray-900 dark:text-white">
                  <Shield className="w-4 h-4 text-[#84CC16] mr-2" />
                  <span>Enterprise SLA &amp; Governance</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed font-normal">
                  All service engagements are protected by NDA, transparent milestone billing, and
                  dedicated post-release maintenance support.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ServiceEnquiryPage;
