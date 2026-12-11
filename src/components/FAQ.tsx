import { useState, useRef } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQ_DATA = [
  {
    question: "Are demo classes available?",
    answer: "Yes. Demo sessions are available for selected courses so students can understand the teaching methodology before enrollment.",
  },
  {
    question: "Do you help students improve communication skills?",
    answer: "Yes. We also focus on communication skills, interview confidence, and professional development to prepare students for careers.",
  },
  {
    question: "What makes NexxTechs different from other institutes?",
    answer: "We combine technical training with practical exposure, mentorship, career support, and real-world learning to help students become job-ready.",
  },
  {
    question: "I am from a non-technical background. Can I still join?",
    answer: "Yes. Our courses are designed in a beginner-friendly manner so students from any background can learn comfortably.",
  },
  {
    question: "Can beginners learn coding at NexxTechs?",
    answer: "Yes. We teach fundamentals from scratch, making it easier for beginners to start their learning journey.",
  },
  {
    question: "How do you track student progress?",
    answer: "Regular assignments, practical work, assessments, and mentor feedback help track improvement and performance.",
  },
  {
    question: "Is placement assistance provided?",
    answer: "Yes. We support students with placement assistance, interview preparation, and career counseling.",
  },
  {
    question: "How can we contact NexxTechs for admission inquiries?",
    answer: "You can contact us through our website, social media platforms, phone, or by visiting the institute directly for counseling and support.",
  },
  {
    question: "Which course is best for getting a high-paying IT job?",
    answer: "Courses like Data Science & AI, Cyber Security, Cloud Computing, and Full Stack Development are among the most in-demand career options today.",
  },
  {
    question: "What are the career opportunities after learning Cyber Security?",
    answer: "Students can explore high-paying roles such as Security Analyst, Ethical Hacker, Network Security Engineer, SOC Analyst, and Information Security Manager.",
  },
];

export default function FAQ({ faqData = FAQ_DATA }: { faqData?: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  return (
    <section id="faq" ref={containerRef} className="pt-4 md:pt-6 pb-12 md:pb-16 bg-transparent transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#84CC16]/10 border border-[#84CC16]/20 text-[#65A30D] dark:text-[#84CC16] text-xs font-bold tracking-widest uppercase mb-3">
            Common Questions
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#111827] dark:text-white mb-2">
            Frequently Asked <span className="text-[#84CC16]">Questions</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] dark:text-gray-400">
            Everything you need to know about our training programs and career support.
          </p>
        </div>

        <div className="space-y-2.5 sm:space-y-3">
          {faqData.map((faq, i) => (
            <div
              key={i}
              className={`faq-item border rounded-xl overflow-hidden transition-all duration-200 ${
                openIndex === i
                  ? "border-[#84CC16] bg-white dark:bg-[#1a1d27] shadow-md shadow-[#84CC16]/5"
                  : "border-gray-200 dark:border-white/5 bg-white dark:bg-white/5 hover:border-gray-300 dark:hover:border-white/10"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-3 px-4 sm:py-3.5 sm:px-5 text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                      openIndex === i ? "bg-[#84CC16] text-black" : "bg-gray-100 dark:bg-white/5 text-gray-500"
                    }`}
                  >
                    <HelpCircle size={15} />
                  </div>
                  <span
                    className={`font-bold text-sm sm:text-base transition-colors ${
                      openIndex === i ? "text-[#111827] dark:text-white" : "text-[#111827] dark:text-gray-300 group-hover:text-black dark:group-hover:text-white"
                    }`}
                  >
                    {faq.question}
                  </span>
                </div>
                <ChevronDown
                  size={18}
                  className={`text-gray-400 shrink-0 ml-2 transition-transform duration-200 ${openIndex === i ? "rotate-180 text-[#84CC16]" : ""}`}
                />
              </button>
              {openIndex === i && (
                <div className="px-4 sm:px-5 pb-4 pt-1 pl-14 text-xs sm:text-sm text-[#4B5563] dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-white/5">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
