import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft, Clock, BarChart, Users, Award, BookOpen, CheckCircle,
  Download, Phone, ChevronDown, ChevronUp, Calendar, Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import BrochureModal from "@/components/BrochureModal";
import COURSES_DATA, { replaceLocationForNoida } from "@/data/coursesData";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { PlayCircle, Send } from "lucide-react";
import CERTIFICATION_IMAGES from "@/data/certificationData";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ResponsiveImage from "@/components/ResponsiveImage";
import CourseHiringPartners from "@/components/CourseHiringPartners";
import CourseComparison from "@/components/CourseComparison";
import CoursePlacementStats from "@/components/CoursePlacementStats";
import CourseProjects from "@/components/CourseProjects";
import CourseFAQ from "@/components/CourseFAQ";
import MathCaptcha, { useMathCaptcha } from "@/components/common/MathCaptcha";
import PhoneInputWithCountry, { validatePhone } from "@/components/common/PhoneInputWithCountry";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { WHATSAPP_DISPLAY, buildWhatsAppDirectUrl, buildWhatsAppEnquiryUrl, openWhatsAppUrl } from "@/lib/whatsapp";

const COURSE_SEO: Record<string, { title: string; description: string }> = {
  // Delhi Branch Courses (Vikaspuri & Janakpuri, Delhi)
  "java-full-stack": {
    title: "Java Full Stack Development Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Join the best Java Full Stack Development Course in Vikaspuri & Janakpuri, Delhi at Demo. Learn Java, Spring Boot, React & live projects in 6 months with 100% placement."
  },
  "python-full-stack": {
    title: "Python Full Stack Development Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Join the best Python Full Stack Web Development training institute in Vikaspuri & Janakpuri, Delhi at Demo. Master Python, Django, React, REST APIs & live projects."
  },
  "mern-stack": {
    title: "MERN Stack Development Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Learn MongoDB, Express, React & Node.js with live projects at Demo. Join the top-rated MERN Stack Development Course in Vikaspuri & Janakpuri, Delhi."
  },
  "data-science": {
    title: "Master Data Science & GenAI Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Master Data Science, Machine Learning & Generative AI with practical training at Demo Vikaspuri & Janakpuri, Delhi. Learn with real-world enterprise projects."
  },
  "data-analytics": {
    title: "Top Data Analytics Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Join Demo Data Analytics Course in Vikaspuri & Janakpuri, Delhi and master Excel, SQL, Power BI, Tableau & Python analytics with 100% job placement support."
  },
  "cloud-computing": {
    title: "Cloud Computing Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Learn AWS, Azure & GCP with hands-on labs at Demo. Build cloud computing and architecture skills with real-time projects in Vikaspuri & Janakpuri, Delhi."
  },
  "cyber-security": {
    title: "Best Cyber Security Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Master ethical hacking, network defense & cyber forensics with Demo Cyber Security course in Vikaspuri & Janakpuri, Delhi. CEH-aligned practical training."
  },
  "gen-ai": {
    title: "Generative AI Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Learn Generative AI, LLMs, Prompt Engineering, RAG & build AI applications from scratch with Demo in Vikaspuri & Janakpuri, Delhi."
  },
  "devops": {
    title: "DevOps Engineering Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Learn Docker, Kubernetes, Jenkins, Terraform & CI/CD tools with practical DevOps training at Demo in Vikaspuri & Janakpuri, Delhi. Build industry-ready skills."
  },
  "web-development": {
    title: "Full Stack Web Development Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Become a Full Stack Web Developer with hands-on frontend & backend training at Demo Vikaspuri & Janakpuri, Delhi. Master HTML, CSS, JavaScript, React & Node.js."
  },
  "ui-ux-design": {
    title: "Best UI/UX Design Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Learn UI/UX design, wireframing, prototyping & Figma tools at Demo. Build creative portfolio designs with live projects in Vikaspuri & Janakpuri, Delhi."
  },
  "graphic-design": {
    title: "Best Graphic Design Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Master Photoshop, Illustrator & CorelDRAW with Demo Graphic Design training in Vikaspuri & Janakpuri, Delhi. Learn through live creative agency projects."
  },
  "digital-marketing": {
    title: "Digital Marketing Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Learn SEO, Google Ads, Meta Ads & social media performance marketing with practical training at Demo Vikaspuri & Janakpuri, Delhi."
  },
  "sap-masterclass": {
    title: "SAP Course in Vikaspuri & Janakpuri, Delhi (FICO, MM & S/4HANA) | Demo",
    description: "Join SAP training at Demo and learn FICO, MM & S/4HANA modules with practical ERP sessions in Vikaspuri & Janakpuri, Delhi."
  },
  "dsa": {
    title: "DSA Course in Python & C++ in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Master Data Structures & Algorithms in Python and C++ for coding interviews, placements & FAANG preparation at Demo Vikaspuri, Delhi."
  },
  "dsa-with-java": {
    title: "Best DSA with Java Course in Vikaspuri & Janakpuri, Delhi | Demo",
    description: "Learn Data Structures & Algorithms with Java at Demo. Prepare for top product tech interviews with extensive coding practice in Vikaspuri, Delhi."
  },

  // Noida Sector 2 Branch Courses
  "java-full-stack-noida": {
    title: "Java Full Stack Development Course in Noida Sector 2 | Demo",
    description: "Join the best Java Full Stack Development Course in Noida Sector 2 at Demo. Learn Java, Spring Boot, React & live projects with 100% placement."
  },
  "python-full-stack-noida": {
    title: "Python Full Stack Development Course in Noida Sector 2 | Demo",
    description: "Join the best Python Full Stack Web Development training institute in Noida Sector 2 at Demo. Master Python, Django, React, REST APIs & live projects."
  },
  "mern-stack-noida": {
    title: "MERN Stack Development Course in Noida Sector 2 | Demo",
    description: "Learn MongoDB, Express, React & Node.js with live projects at Demo. Join the top MERN Stack Development Course in Noida Sector 2."
  },
  "data-science-noida": {
    title: "Master Data Science & GenAI Course in Noida Sector 2 | Demo",
    description: "Master Data Science, Machine Learning & Generative AI with hands-on training at Demo Noida Sector 2. Build real-world enterprise projects."
  },
  "data-analytics-noida": {
    title: "Top Data Analytics Course in Noida Sector 2 | Demo",
    description: "Join Demo Data Analytics Course in Noida Sector 2 and master Excel, SQL, Power BI, Tableau & Python analytics with placement support."
  },
  "cloud-computing-noida": {
    title: "Cloud Computing Course in Noida Sector 2 | Demo",
    description: "Learn AWS, Azure & GCP with hands-on labs at Demo. Build cloud computing skills with real-time projects in Noida Sector 2."
  },
  "cyber-security-noida": {
    title: "Best Cyber Security Course in Noida Sector 2 | Demo",
    description: "Master ethical hacking, network defense & cyber forensics with Demo Cyber Security course in Noida Sector 2. CEH-aligned practical training."
  },
  "gen-ai-noida": {
    title: "Generative AI Course in Noida Sector 2 | Demo",
    description: "Learn Generative AI, Large Language Models, Prompt Engineering & build AI applications from scratch with Demo in Noida Sector 2."
  },
  "devops-noida": {
    title: "DevOps Engineering Course in Noida Sector 2 | Demo",
    description: "Learn Docker, Kubernetes, Jenkins & CI/CD tools with practical DevOps training at Demo in Noida Sector 2. Build industry-ready skills."
  },
  "web-development-noida": {
    title: "Full Stack Web Development Course in Noida Sector 2 | Demo",
    description: "Become a Full Stack Web Developer with hands-on frontend & backend training at Demo Noida Sector 2. Master HTML, CSS, JavaScript, React & Node.js."
  },
  "ui-ux-design-noida": {
    title: "Best UI/UX Design Course in Noida Sector 2 | Demo",
    description: "Learn UI/UX design, wireframing, prototyping & Figma tools at Demo. Build creative design skills with practical projects in Noida Sector 2."
  },
  "graphic-design-noida": {
    title: "Best Graphic Design Course in Noida Sector 2 | Demo",
    description: "Master Photoshop, Illustrator & CorelDRAW with Demo Graphic Design training in Noida Sector 2. Learn through live creative agency projects."
  },
  "digital-marketing-noida": {
    title: "Digital Marketing Course in Noida Sector 2 | Demo",
    description: "Learn SEO, Google Ads, Meta Ads & social media performance marketing with practical training at Demo Noida Sector 2."
  },
  "sap-masterclass-noida": {
    title: "SAP Course in Noida Sector 2 (FICO, MM & S/4HANA) | Demo",
    description: "Join SAP training at Demo and learn FICO, MM & S/4HANA modules with practical ERP sessions in Noida Sector 2."
  },
  "dsa-noida": {
    title: "DSA Course in Python & C++ in Noida Sector 2 | Demo",
    description: "Master Data Structures & Algorithms in Python and C++ for coding interviews, placements & FAANG preparation at Demo Noida Sector 2."
  },
  "dsa-with-java-noida": {
    title: "Best DSA with Java Course in Noida Sector 2 | Demo",
    description: "Learn Data Structures & Algorithms with Java at Demo. Prepare for top technical interviews with coding practice in Noida Sector 2."
  }
};

const locationReplacer = (text: any, isNoidaLoc: boolean): string => {
  if (!text || !isNoidaLoc) return text || "";
  return text
    .replace(/in Delhi/g, "in Noida")
    .replace(/in Janakpuri/g, "in Noida Sector 2")
    .replace(/in Vikaspuri/g, "in Noida NCR")
    .replace(/Janakpuri/g, "Sector 2, Noida")
    .replace(/Vikaspuri, New Delhi/g, "Sector 2, Noida")
    .replace(/Vikaspuri Delhi/g, "Sector 2, Noida")
    .replace(/Vikaspuri/g, "Sector 2, Noida")
    .replace(/New Delhi/g, "Noida")
    .replace(/Delhi NCR/g, "Noida NCR")
    .replace(/Delhi/g, "Noida");
};

const formatCourse = (rawCourse: any, isNoidaLoc: boolean): any => {
  if (!rawCourse) return undefined;
  if (!isNoidaLoc) return rawCourse;

  const titleWithNoida = rawCourse.title?.includes("in Noida")
    ? rawCourse.title
    : `${rawCourse.title} in Noida`;

  return {
    ...rawCourse,
    title: titleWithNoida,
    tagline: locationReplacer(rawCourse.tagline, true),
    overview: locationReplacer(rawCourse.overview, true),
    aboutContent: locationReplacer(rawCourse.aboutContent, true),
    highlights: Array.isArray(rawCourse.highlights)
      ? rawCourse.highlights.map((h: string) => locationReplacer(h, true))
      : rawCourse.highlights,
    batchTimings: rawCourse.batch_timings || rawCourse.batchTimings || [],
    trendingTools: rawCourse.trending_tools || rawCourse.trendingTools || [],
    brochureUrl: rawCourse.brochure_url || rawCourse.brochureUrl || "",
  };
};

export default function CourseDetail() {
  const { slug } = useParams();
  const safeSlug = slug || "";
  const navigate = useNavigate();
  const [openModule, setOpenModule] = useState(0);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [demoPopupOpen, setDemoPopupOpen] = useState(false);
  const [demoForm, setDemoForm] = useState({ name: "", phone: "", course_interested: safeSlug, branch: safeSlug.endsWith('-noida') ? "Demo Noida" : "Demo Delhi" });
  const [demoCountryCode, setDemoCountryCode] = useState("+91");
  const [demoLoading, setDemoLoading] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoWaUrl, setDemoWaUrl] = useState("");
  const [demoError, setDemoError] = useState("");

  const {
    problem: mathProblem,
    userAnswer: mathAnswer,
    setUserAnswer: setMathAnswer,
    error: mathError,
    refreshProblem: refreshMathProblem,
    validateCaptcha,
  } = useMathCaptcha();

  const isNoida = safeSlug.endsWith('-noida');
  const baseSlug = isNoida ? safeSlug.replace('-noida', '') : safeSlug;

  // Start with static data, then try API
  const staticCourse = COURSES_DATA.find((c) => c.slug === (isNoida ? safeSlug : baseSlug)) || COURSES_DATA.find((c) => c.slug === baseSlug);
  const [course, setCourse] = useState(formatCourse(staticCourse, isNoida));
  const certImages = CERTIFICATION_IMAGES[baseSlug] || CERTIFICATION_IMAGES["web-development"];

  

  useEffect(() => {
    // Reset to static data immediately when slug changes for instant feedback
    const newStaticCourse = COURSES_DATA.find((c) => c.slug === (isNoida ? slug : baseSlug)) || COURSES_DATA.find((c) => c.slug === baseSlug);
    setCourse(formatCourse(newStaticCourse, isNoida));
    
    window.scrollTo(0, 0);
    
    setDemoPopupOpen(false);
    setDemoSubmitted(false);
    setDemoForm({ name: "", phone: "", course_interested: (isNoida ? `${newStaticCourse?.title} in Noida` : newStaticCourse?.title) || "", branch: isNoida ? "Demo Noida" : "Demo Delhi" });
    
    // Popup form after 15 seconds
    const timer = setTimeout(() => {
      setDemoPopupOpen(true);
    }, 15000);
    
    return () => clearTimeout(timer);
  }, [slug, isNoida, baseSlug]);

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoForm.name || !demoForm.phone) {
      setDemoError("Please fill all required fields");
      return;
    }
    if (!/^[A-Za-z\s]+$/.test(demoForm.name)) {
      setDemoError("Name should only contain letters");
      return;
    }

    // Phone validation according to country / postal dial code
    const phoneVal = validatePhone(demoForm.phone, demoCountryCode);
    if (!phoneVal.isValid) {
      setDemoError(phoneVal.error);
      return;
    }

    // Math captcha validation (client-side only, not stored in DB)
    if (!validateCaptcha()) {
      return;
    }

    setDemoError("");
    setDemoLoading(true);
    const url = buildWhatsAppEnquiryUrl({
      name: demoForm.name,
      phone: phoneVal.fullPhone,
      interestedIn: demoForm.course_interested || course?.title,
      subject: `Free Demo Request - ${demoForm.branch}`,
      extraFields: [{ label: "Preferred Branch", value: demoForm.branch }],
    });
    openWhatsAppUrl(url);
    setDemoWaUrl(url);
    setDemoSubmitted(true);
    setDemoLoading(false);
    refreshMathProblem();
  };

  if (!course) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center" data-testid="course-not-found">
        <SEOHead
          title="Loading Course | Demo IT Training"
          description="Loading the course curriculum, projects, and details at Demo IT Training Delhi."
        />
        <h2 className="text-2xl font-bold text-[#111827] dark:text-white mb-4">Course Not Found</h2>
        <Button onClick={() => navigate("/")} className="bg-[#84CC16] text-black rounded-full px-6">
          <ArrowLeft size={16} className="mr-2" /> Back to Home
        </Button>
      </div>
    );
  }

  const seoInfo = COURSE_SEO[safeSlug] || (() => {
    if (safeSlug.endsWith('-noida')) {
      const nBaseSlug = safeSlug.replace('-noida', '');
      const baseSeo = COURSE_SEO[nBaseSlug] || {
        title: `${course.title} Course in Noida Sector 2 | Demo`,
        description: `Learn ${course.title} at Demo Noida Sector 2. ${course.duration} course with 100% placement assistance, real-world projects & industry certification.`
      };
      return {
        title: baseSeo.title.includes("in Noida Sector 2") 
          ? baseSeo.title 
          : baseSeo.title.replace(/in Vikaspuri & Janakpuri, Delhi|in Vikaspuri|in Janakpuri|in Delhi/gi, "in Noida Sector 2"),
        description: baseSeo.description.replace(/Vikaspuri & Janakpuri, Delhi|Vikaspuri, Delhi|Delhi/gi, "Noida Sector 2")
      };
    }
    const standardSeo = COURSE_SEO[baseSlug] || {
      title: `${course.title} Course in Vikaspuri & Janakpuri, Delhi | Demo`,
      description: `Learn ${course.title} at Demo Vikaspuri & Janakpuri, Delhi. ${course.duration} course with 100% placement assistance, real-world projects & industry certification. Enroll today!`
    };
    return standardSeo;
  })();

  return (
    <>
      <div className="min-h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-white selection:bg-[#84CC16]/30 transition-colors duration-300" data-testid="course-detail-page">
        {/* Subtle Background Glows */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#84CC16]/5 dark:bg-[#84CC16]/5 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 dark:bg-blue-500/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-[30%] left-[60%] w-[30%] h-[30%] bg-purple-500/5 dark:bg-purple-500/5 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10">
          {/* SEO Head with Course Schema */}
        <SEOHead
          title={seoInfo.title}
          description={seoInfo.description}
          canonical={`/course/${safeSlug}`}
          keywords={safeSlug.endsWith('-noida') ? "Demo Noida, IT training institute Noida, computer institute Noida, software training institute Noida, data science course Noida, data science institute Noida, data analytics course Noida, artificial intelligence course Noida, generative AI course Noida, machine learning course Noida, cloud computing course Noida, AWS course Noida, DevOps course Noida, cybersecurity course Noida, ethical hacking course Noida, Java full stack course Noida, web development course Noida, Python course Noida, digital marketing course Noida, UI UX design course Noida" : undefined}
          jsonLd={{
            "@context": "https://schema.org",
            "@type": "Course",
            "name": isNoida ? (course.title.includes("in Noida") ? `${course.title} Training` : `${course.title} Training in Noida`) : `${course.title} Training in Delhi`,
            "description": course.overview || course.tagline,
            "url": `https://www.demo.com/course/${slug}`,
            "provider": {
              "@type": "Organization",
              "name": isNoida ? "Demo Noida" : "Demo",
              "sameAs": "https://www.demo.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": isNoida ? "B-136 Upper, Ground floor, B Block, Sector 2" : "B-54 Krishna Park",
                "addressLocality": isNoida ? "Noida" : "Vikaspuri, New Delhi",
                "postalCode": isNoida ? "201301" : "110018",
                "addressCountry": "IN"
              }
            },
            "timeRequired": course.duration,
            "educationalLevel": course.level,
            "offers": {
              "@type": "Offer",
              "category": "Fee-based",
              "priceCurrency": "INR",
              "price": "0",
              "url": `https://www.demo.com/course/${slug}`
            },
            "hasCourseInstance": {
              "@type": "CourseInstance",
              "courseMode": "Blended",
              "instructor": { "@type": "Organization", "name": isNoida ? "Demo Noida" : "Demo" }
            }
          }}
        />
        <Breadcrumbs items={[
          { name: isNoida ? "Courses Noida" : "Courses", path: isNoida ? "/courses-noida" : "/courses" },
          { name: course.title, path: `/course/${slug}` }
        ]} />
        {/* Hero Banner */}
        <section className="bg-[#0A0A0A] text-white py-16 md:py-20">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <button
              onClick={() => navigate(isNoida ? "/courses-noida" : "/courses")}
              className="flex items-center gap-2 text-gray-400 hover:text-[#84CC16] transition-colors mb-8 text-sm"
              data-testid="back-to-courses"
            >
              <ArrowLeft size={16} /> Back to All Courses
            </button>

            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <Badge className="bg-[#84CC16] text-black font-semibold px-3 py-1">
                  {course.level}
                </Badge>
                <h1 className="text-4xl sm:text-5xl font-black leading-tight" data-testid="course-title">
                  {course.title}
                </h1>
                <p className="text-gray-400 text-lg">{course.tagline}</p>

                <div className="flex flex-wrap gap-6 pt-2">
                  <div className="flex items-center gap-2">
                    <Clock size={18} className="text-[#84CC16]" />
                    <span className="text-sm">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart size={18} className="text-[#84CC16]" />
                    <span className="text-sm">{course.level}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-[#84CC16]" />
                    <span className="text-sm">Batch Starting Soon</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <Button
                    onClick={() => setDemoPopupOpen(true)}
                    className="bg-[#84CC16] text-black font-semibold rounded-full px-8 py-6 text-base hover:bg-[#65A30D] transition-all duration-300 hover:-translate-y-1"
                    data-testid="course-enquire-btn"
                  >
                    Enquire Now
                    <Phone size={16} className="ml-2" />
                  </Button>
                  <Button
                    onClick={() => setDemoPopupOpen(true)}
                    className="bg-white text-[#111827] font-extrabold rounded-full px-8 py-6 text-base transition-all duration-300 shadow-[0_4px_20px_rgba(132,204,22,0.4)] hover:shadow-[0_8px_30px_rgba(132,204,22,0.6)] hover:-translate-y-1 border-2 border-[#84CC16]/50"
                  >
                    <PlayCircle size={18} className="mr-2 text-[#84CC16]" /> Book Free Demo
                  </Button>
                  <Button
                    onClick={() => setBrochureOpen(true)}
                    variant="outline"
                    className="border-gray-600 text-white font-semibold rounded-full px-8 py-6 text-base hover:bg-white hover:text-black transition-all duration-300"
                    data-testid="course-brochure-btn"
                  >
                    <Download size={16} className="mr-2" /> Download Brochure
                  </Button>
                </div>
              </div>

              {/* Image & Stats Cards */}
              <div className="flex flex-col gap-6">
                {course.image && (
                  <div className="relative w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl group bg-white">
                    <ResponsiveImage src={course.image} alt={isNoida ? `${course.title} Course in Noida | Demo IT Training Institute Sector 2 Noida` : `${course.title} Course in Delhi | Demo IT Training Institute Vikaspuri`} width={600} height={400} className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700" />
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  {course.highlights.map((h: string, i: number) => (
                  <div
                    key={i}
                    className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-[#84CC16]/30 transition-colors"
                    data-testid={`highlight-${i}`}
                  >
                    <CheckCircle size={22} className="text-[#84CC16] mb-3" />
                    <span className="text-sm font-medium">{h}</span>
                  </div>
                ))}
              </div>
              </div>
            </div>
          </div>
        </section>

        {/* Course Overview */}
        <section className="py-16 md:py-20 bg-transparent border-t border-white/5">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-3 gap-10">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Overview */}
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4" data-testid="course-overview-heading">
                    Course Overview
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{course.overview}</p>
                </div>

                {/* Detailed SEO About Content */}
                {course.aboutContent && (
                  <div className="bg-[#84CC16]/5 border border-[#84CC16]/10 rounded-3xl p-8 md:p-10 shadow-sm transition-all duration-300 hover:shadow-md">
                    <h2 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-6">
                      About this <span className="text-[#84CC16]">Course</span>
                    </h2>
                    <div className="prose dark:prose-invert max-w-none">
                      {course.aboutContent.split('\n\n').map((para: string, i: number) => (
                        <p key={i} className="text-[#4B5563] dark:text-gray-300 text-lg leading-relaxed mb-6 last:mb-0">
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {/* Trending Tools */}
                {course.trendingTools && course.trendingTools.length > 0 && (
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-[#111827] dark:text-white mb-4 flex items-center gap-2">
                      <Zap size={24} className="text-[#84CC16]" />
                      Trending Tech & AI Tools
                    </h2>
                    <div className="flex flex-wrap gap-3">
                      {course.trendingTools.map((tool: string, i: number) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#1a1d27] border border-gray-100 dark:border-white/5 text-sm font-medium text-[#111827] dark:text-gray-200 shadow-sm hover:border-[#84CC16]/50 transition-colors cursor-default"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#84CC16]"></span>
                          {tool}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Syllabus */}
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6" data-testid="course-syllabus-heading">
                    <BookOpen size={28} className="inline mr-2 text-[#84CC16]" />
                    Course Syllabus
                  </h2>
                  <div className="space-y-3">
                    {course.modules.map((mod: any, i: number) => (
                      <div
                        key={i}
                        className="bg-white dark:bg-[#1a1d27] border border-gray-100 dark:border-white/5 rounded-xl overflow-hidden"
                        data-testid={`module-${i}`}
                      >
                        <button
                          onClick={() => setOpenModule(openModule === i ? -1 : i)}
                          className="w-full flex items-center justify-between p-5 text-left hover:bg-[#F4FCE3] dark:hover:bg-[#84CC16]/10 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-[#84CC16] text-black text-sm font-bold flex items-center justify-center">
                              {i + 1}
                            </span>
                            <span className="font-semibold text-[#111827] dark:text-white">{mod.name}</span>
                          </div>
                          {openModule === i ? <ChevronUp size={18} className="text-[#84CC16]" /> : <ChevronDown size={18} className="text-gray-400" />}
                        </button>
                        {openModule === i && (
                          <div className="px-5 pb-5 pt-0">
                            <div className="grid sm:grid-cols-2 gap-2 pl-11">
                              {mod.topics.map((topic: string, j: number) => (
                                <div key={j} className="flex items-center gap-2 text-sm text-[#4B5563] dark:text-gray-400">
                                  <CheckCircle size={14} className="text-[#84CC16] shrink-0" />
                                  {topic}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Info Card */}
                <div className="bg-white dark:bg-[#1a1d27] border border-gray-100 dark:border-white/5 rounded-2xl p-6 sticky top-24">
                  <h3 className="font-bold text-[#111827] dark:text-white text-lg mb-5">Course Details</h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#4B5563] dark:text-gray-400 flex items-center gap-2">
                        <Clock size={16} className="text-[#84CC16]" /> Duration
                      </span>
                      <span className="font-semibold text-[#111827] dark:text-white">{course.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#4B5563] dark:text-gray-400 flex items-center gap-2">
                        <BarChart size={16} className="text-[#84CC16]" /> Level
                      </span>
                      <span className="font-semibold text-[#111827] dark:text-white">{course.level}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#4B5563] dark:text-gray-400 flex items-center gap-2">
                        <BookOpen size={16} className="text-[#84CC16]" /> Modules
                      </span>
                      <span className="font-semibold text-[#111827] dark:text-white">{course.modules.length} Modules</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#4B5563] dark:text-gray-400 flex items-center gap-2">
                        <Award size={16} className="text-[#84CC16]" /> Certificate
                      </span>
                      <span className="font-semibold text-[#111827] dark:text-white">Yes</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 dark:border-white/10 pt-5 mb-5">
                    <div className="text-sm text-[#4B5563] dark:text-gray-400 mb-1">Fees</div>
                    <div className="text-lg font-bold text-[#84CC16]">Contact for Pricing</div>
                  </div>

                  <Button
                    onClick={() => setDemoPopupOpen(true)}
                    className="w-full bg-white text-[#111827] font-extrabold rounded-xl py-5 transition-all mb-3 shadow-[0_4px_15px_rgba(132,204,22,0.3)] hover:shadow-[0_8px_25px_rgba(132,204,22,0.5)] hover:-translate-y-1 border border-[#84CC16]/50"
                  >
                    <PlayCircle size={16} className="mr-2 text-[#84CC16]" /> Book Free Demo
                  </Button>

                  <Button
                    onClick={() => setDemoPopupOpen(true)}
                    className="w-full bg-[#84CC16] text-black font-semibold rounded-xl py-5 hover:bg-[#65A30D] transition-all mb-3"
                    data-testid="sidebar-enquire-btn"
                  >
                    <Phone size={16} className="mr-2" /> Enquire Now
                  </Button>

                  <a
                    href={buildWhatsAppDirectUrl(`Hello Demo! I would like to enquire about the ${course.title} course.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold rounded-xl py-3.5 text-sm transition-all mb-3 shadow-md shadow-[#25D366]/20"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    WhatsApp Enquiry
                  </a>

                  <a href={isNoida ? "tel:+917987059430" : "tel:+919217179762"} className="block text-center text-sm text-[#4B5563] dark:text-gray-400 hover:text-[#84CC16] transition-colors">
                    Or call: {isNoida ? "+91 7987059430" : "+91 9217179762"}
                  </a>

                  {/* Batch Timings */}
                  <div className="mt-6 border-t border-gray-100 dark:border-white/10 pt-5">
                    <h4 className="font-semibold text-[#111827] dark:text-white text-sm mb-3 flex items-center gap-2">
                      <Calendar size={16} className="text-[#84CC16]" /> Batch Timings
                    </h4>
                    <div className="space-y-2">
                      {course.batchTimings.map((bt: string, i: number) => (
                        <div key={i} className="text-xs text-[#4B5563] dark:text-gray-400 bg-[#F9FAFB] dark:bg-[#0f1117] rounded-lg px-3 py-2">
                          {bt}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CourseHiringPartners />
        <CourseComparison courseTitle={course.title} />
        <CourseProjects courseSlug={course.slug} courseTitle={course.title} />
        <CoursePlacementStats />

        {/* Certification Section */}
        {certImages && certImages.length > 0 && (
          <section className="py-10 md:py-12 bg-transparent overflow-hidden border-t border-white/5 transition-colors duration-300">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-8 text-center">
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-3">
                Industry-Recognized <span className="text-[#84CC16]">Certification</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
                Our institute prepares the certification in the proper method. Earn a valuable credential that validates your expertise and accelerates your career growth.
              </p>
            </div>
            
            <div className="relative flex overflow-hidden group">
              <div className="animate-marquee flex gap-6 py-4 whitespace-nowrap shrink-0 min-w-full pr-6">
                {certImages.concat(certImages).map((img: string, i: number) => (
                  <div key={i} className="flex-none w-[220px] md:w-[280px] h-[160px] md:h-[200px] rounded-xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-sm hover:shadow-md hover:border-[#84CC16]/50 dark:hover:border-[#84CC16]/50 transition-all duration-300 hover:scale-105 bg-[#F9FAFB] dark:bg-white/5 flex items-center justify-center p-3">
                    <img src={img} alt={isNoida ? `${course.title} Certification from Demo IT Training Institute Noida` : `${course.title} Certification from Demo IT Training Institute Delhi`} width={280} height={200} className="max-w-full max-h-full object-contain rounded-lg mix-blend-multiply dark:mix-blend-normal" loading="lazy" />
                  </div>
                ))}
              </div>
              <div className="animate-marquee flex gap-6 py-4 whitespace-nowrap shrink-0 min-w-full pr-6" aria-hidden="true">
                {certImages.concat(certImages).map((img: string, i: number) => (
                  <div key={`second-${i}`} className="flex-none w-[220px] md:w-[280px] h-[160px] md:h-[200px] rounded-xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-sm hover:shadow-md hover:border-[#84CC16]/50 dark:hover:border-[#84CC16]/50 transition-all duration-300 hover:scale-105 bg-[#F9FAFB] dark:bg-white/5 flex items-center justify-center p-3">
                    <img src={img} alt={isNoida ? `${course.title} Certification from Demo IT Training Institute Noida` : `${course.title} Certification from Demo IT Training Institute Delhi`} width={280} height={200} className="max-w-full max-h-full object-contain rounded-lg mix-blend-multiply dark:mix-blend-normal" loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

            {(() => {
              const topModules = course.modules?.slice(0, 3).map((m: any) => m.name.replace(/^Module \d+:\s*/, '')) || [];
              const topTools = course.trendingTools?.slice(0, 4).join(', ') || 'industry-standard tools';
              const topHighlights = course.highlights?.join(', ') || course.tagline;

              const faqs = [
                // 3 General FAQs
                { q: `What is the fee for ${course.title} course at Demo?`, a: isNoida ? `The fee for our ${course.title} course is competitive and includes study material, lab access, project work, and certification. Contact us at +91 7987059430 or visit our Sector 2 Noida campus for exact pricing and ongoing offers.` : `The fee for our ${course.title} course is competitive and includes study material, lab access, project work, and certification. Contact us at +91 9217179762 or visit our Vikaspuri Delhi campus for exact pricing and ongoing offers.` },
                { q: `Is placement guaranteed after completing ${course.title}?`, a: `Demo provides 100% placement assistance with a 95% placement rate. We have tie-ups with 500+ companies including MNCs in ${isNoida ? 'Noida, Delhi NCR,' : 'Delhi NCR'} and across India. Our dedicated placement cell helps with resume building, mock interviews, and interview scheduling.` },
                { q: `Do I get a certificate after completing ${course.title}?`, a: `Yes! You receive an industry-recognized certification upon course completion. Our certifications are valued by top employers across India and globally.` },
                // 3 Technical FAQs
                { q: `What topics are covered in the ${course.title} course syllabus?`, a: `Our ${course.title} course covers ${course.modules?.length || 6}+ comprehensive modules including ${topModules.join(', ')}${course.modules?.length > 3 ? ' and more' : ''}. Each module includes hands-on projects, real-world case studies, and assessments to ensure deep understanding.` },
                { q: `What tools and technologies will I learn in ${course.title}?`, a: `You will get hands-on experience with trending industry tools like ${topTools}. Our curriculum is regularly updated to include the latest technologies that employers demand in 2026.` },
                { q: `What are the key skills I will gain from the ${course.title} course?`, a: `After completing this ${course.duration} program, you will master: ${topHighlights}. The course is designed for ${course.level} level learners and includes live project work to build a strong professional portfolio.` },
                // 4 Additional FAQs
                { q: `What is the teaching methodology at Demo?`, a: `We follow a 100% practical, project-based learning approach. You'll work on real-world industry scenarios, case studies, and live projects to gain hands-on experience that mirrors the actual IT industry.` },
                { q: `Can I attend a demo class before enrolling?`, a: `Absolutely! We offer free demo sessions for all our courses. This allows you to experience our teaching style, interact with our expert mentors, and understand the course depth before making a commitment.` },
                { q: `Are there weekend batches for working professionals?`, a: `Yes, we offer flexible batch timings including weekend and late-evening sessions specifically designed for working professionals and college students to balance their schedule effectively.` },
                { q: `What are the prerequisites for joining this course?`, a: `Our courses are designed to be beginner-friendly. While a basic understanding of computers is helpful, we teach everything from scratch. No prior coding or technical background is required for most of our programs.` },
              ];

              return <CourseFAQ faqs={faqs} courseTitle={course.title} isNoida={isNoida} />;
            })()}

        {/* Related Courses & Cross-Links */}
        <section className="py-16 bg-transparent border-t border-white/5 transition-colors duration-300">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Explore More <span className="text-[#84CC16]">Courses</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {COURSES_DATA.filter(c => c.slug !== baseSlug && !c.slug.endsWith('-noida')).slice(0, 4).map(rc => (
                <Link key={rc.slug} to={`/course/${isNoida ? rc.slug + '-noida' : rc.slug}`} className="group bg-[#F9FAFB] dark:bg-[#151515] border border-gray-200 dark:border-white/5 rounded-2xl p-5 hover:border-[#84CC16]/40 transition-all duration-300 hover:-translate-y-1">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-[#84CC16] transition-colors mb-2">{isNoida ? rc.title + " in Noida" : rc.title}</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">{rc.tagline}</p>
                  <span className="text-xs font-bold text-[#84CC16]">Explore Course →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>

      <BrochureModal
        isOpen={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        courseName={course.title}
        brochureUrl={course.brochureUrl || undefined}
      />

      <Dialog open={demoPopupOpen} onOpenChange={setDemoPopupOpen}>
        <DialogContent className="sm:max-w-[450px] bg-white dark:bg-[#1a1d27] border border-gray-100 dark:border-white/5 rounded-2xl p-6 shadow-2xl">
          <DialogHeader className="mb-2">
            <DialogTitle className="text-2xl font-bold text-[#111827] dark:text-white">
              Book a <span className="text-[#84CC16]">Free Demo</span>
            </DialogTitle>
            <DialogDescription className="text-sm text-[#4B5563] dark:text-gray-400">
              Experience our {course.title} course for free.
            </DialogDescription>
          </DialogHeader>

          {demoSubmitted && !demoError ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#25D366]/15 flex items-center justify-center mx-auto">
                <CheckCircle size={32} className="text-[#25D366]" />
              </div>
              <h3 className="text-2xl font-bold text-[#111827] dark:text-white">WhatsApp Message Ready</h3>
              <p className="text-sm text-[#4B5563] dark:text-gray-400">
                Review your free demo request for <span className="font-semibold text-[#111827] dark:text-white">{WHATSAPP_DISPLAY}</span> and tap Send in WhatsApp.
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={demoWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold rounded-full py-3.5 text-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Open WhatsApp
                </a>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDemoSubmitted(false)}
                  className="w-full rounded-full py-2.5 text-xs"
                >
                  Submit Another
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleDemoSubmit} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4B5563] dark:text-gray-300 mb-2">Full Name</label>
                <Input
                  type="text"
                  placeholder="Enter your name"
                  value={demoForm.name}
                  onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                  className="rounded-xl border-gray-200 bg-[#F9FAFB] dark:bg-[#0f1117] dark:border-gray-700 dark:text-white px-4 py-3 focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20"
                />
              </div>

              <PhoneInputWithCountry
                phone={demoForm.phone}
                onChangePhone={(val) => setDemoForm({ ...demoForm, phone: val })}
                countryCode={demoCountryCode}
                onChangeCountryCode={setDemoCountryCode}
              />

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4B5563] dark:text-gray-300 mb-2">Branch</label>
                <Select
                  value={demoForm.branch}
                  onValueChange={(value) => setDemoForm({ ...demoForm, branch: value })}
                >
                  <SelectTrigger className="w-full rounded-xl border-gray-200 bg-[#F9FAFB] dark:bg-[#0f1117] dark:border-gray-700 dark:text-white px-4 py-3 focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 h-12">
                    <SelectValue placeholder="Select Branch" />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-[#1a1d27] border-gray-200 dark:border-gray-700">
                    <SelectItem value="Demo Delhi">Demo Delhi</SelectItem>
                    <SelectItem value="Demo Noida">Demo Noida</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Random math sum question - mandatory but not stored in DB */}
              <MathCaptcha
                problem={mathProblem}
                value={mathAnswer}
                onChange={setMathAnswer}
                error={mathError}
                onRefresh={refreshMathProblem}
              />

              {demoError && <p className="text-red-500 text-xs font-medium mt-1">{demoError}</p>}
              {demoSubmitted && demoError && <p className="text-[#84CC16] text-xs font-medium mt-1">Request successfully redirected.</p>}

              <Button
                type="submit"
                disabled={demoLoading}
                className="w-full bg-[#84CC16] text-black font-bold rounded-xl py-6 mt-4 text-base hover:bg-[#65A30D] transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 shadow-[0_0_15px_rgba(132,204,22,0.4)]"
              >
                {demoLoading ? "Submitting..." : "Book Demo Now"}
                <Send size={16} className="ml-2" />
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
