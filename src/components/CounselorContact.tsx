import { useState, type FormEvent } from "react";
import { UserPlus, Phone, CheckCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import MathCaptcha, { useMathCaptcha } from "@/components/common/MathCaptcha";
import PhoneInputWithCountry, { validatePhone } from "@/components/common/PhoneInputWithCountry";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { WHATSAPP_DISPLAY, buildWhatsAppDirectUrl, buildWhatsAppEnquiryUrl, openWhatsAppUrl } from "@/lib/whatsapp";

export default function CounselorContact({ isNoida = false }: { isNoida?: boolean }) {
  const [form, setForm] = useState({ name: "", phone: "" });
  const [countryCode, setCountryCode] = useState("+91");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [waUrl, setWaUrl] = useState("");
  const [error, setError] = useState("");

  const branchPhone = isNoida ? "+91 7987059430" : "+91 9217179762";
  const branchCity = isNoida ? "Noida Sector 2" : "Delhi Vikaspuri";

  const {
    problem: mathProblem,
    userAnswer: mathAnswer,
    setUserAnswer: setMathAnswer,
    error: mathError,
    refreshProblem: refreshMathProblem,
    validateCaptcha,
  } = useMathCaptcha();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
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
      subject: `Free Career Counseling Request (${branchCity})`,
      extraFields: [{ label: "Center", value: branchCity }],
    });
    openWhatsAppUrl(url);
    setWaUrl(url);
    setSubmitted(true);
    setLoading(false);
    setForm({ name: "", phone: "" });
    refreshMathProblem();
  };

  return (
    <section className="py-16 md:py-24 bg-transparent">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F4FCE3] dark:bg-[#1a1d27] border border-[#84CC16]/20 dark:border-white/5 rounded-3xl p-8 md:p-12 shadow-xl shadow-[#84CC16]/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <UserPlus size={150} />
          </div>

          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-[#84CC16]/20 text-[#65A30D] dark:text-[#84CC16] text-xs font-bold uppercase tracking-wider rounded-full mb-4">
                Talk to an Expert • {branchCity}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] dark:text-white mb-4 leading-tight">
                Get Free <span className="text-[#84CC16]">Career Counseling</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
                Not sure which path to take? Leave your details and our expert counselor at our{" "}
                {branchCity} center will call you directly to guide your career.
              </p>

              <div className="flex flex-wrap items-center gap-6 text-[#111827] dark:text-gray-300">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white dark:bg-[#0f1117] flex items-center justify-center shadow-sm">
                    <Phone size={18} className="text-[#84CC16]" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Call us directly ({branchCity})</div>
                    <a
                      href={`tel:${branchPhone}`}
                      className="font-semibold text-gray-900 dark:text-white hover:text-[#84CC16] transition-colors"
                    >
                      {branchPhone}
                    </a>
                  </div>
                </div>
                <a
                  href={buildWhatsAppDirectUrl(`Hi Demo ${branchCity}, I would like to request free career counseling.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-bold hover:bg-[#1ebe5d] transition-all shadow-md hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0f1117] rounded-2xl p-6 md:p-8 shadow-sm">
              {submitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#25D366]/15 flex items-center justify-center mx-auto">
                    <CheckCircle size={32} className="text-[#25D366]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#111827] dark:text-white">
                    WhatsApp Message Ready
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Review your callback request for <span className="font-semibold text-gray-900 dark:text-white">{WHATSAPP_DISPLAY}</span> and tap Send in WhatsApp.
                  </p>
                  <div className="flex flex-col gap-2.5 pt-1">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold rounded-full py-3 text-sm transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      Open WhatsApp
                    </a>
                    <Button
                      onClick={() => setSubmitted(false)}
                      className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-full px-6 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                      Submit Another
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#111827] dark:text-gray-200 mb-2">
                      Your Name
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a1d27] dark:text-white px-4 py-3 focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20"
                    />
                  </div>
                  <PhoneInputWithCountry
                    phone={form.phone}
                    onChangePhone={(val) => setForm({ ...form, phone: val })}
                    countryCode={countryCode}
                    onChangeCountryCode={setCountryCode}
                  />
                  <MathCaptcha
                    problem={mathProblem}
                    value={mathAnswer}
                    onChange={setMathAnswer}
                    error={mathError}
                    onRefresh={refreshMathProblem}
                  />

                  {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#84CC16] text-black font-semibold rounded-full py-6 mt-4 text-base hover:bg-[#65A30D] transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50"
                  >
                    {loading ? "Requesting..." : "Request Call Back"}
                    <Send size={16} className="ml-2" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
