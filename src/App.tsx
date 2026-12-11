import { Suspense, lazy, useState, useEffect, type ReactNode } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import HeroSection from "@/components/HeroSection";

const FloatingButtons = lazy(() => import("@/components/FloatingButtons"));
const PopupEnquiry = lazy(() => import("@/components/PopupEnquiry"));
const GoogleReviewBar = lazy(() => import("@/components/GoogleReviewBar"));
const PageTransition = lazy(() => import("@/components/PageTransition"));

const CoursesGrid = lazy(() => import("@/components/CoursesGrid"));
const VideoTestimonials = lazy(() => import("@/components/VideoTestimonials"));
const WhyChooseUs = lazy(() => import("@/components/WhyChooseUs"));
const StudentProjects = lazy(() => import("@/components/StudentProjects"));
const PlacementSuccess = lazy(() => import("@/components/PlacementSuccess"));
const TrainingPartners = lazy(() => import("@/components/TrainingPartners"));
const EnquiryForm = lazy(() => import("@/components/EnquiryForm"));
const CareerTransformation = lazy(() => import("@/components/CareerTransformation"));
const ExploreMore = lazy(() => import("@/components/ExploreMore"));
const TextRevealAnimation = lazy(() => import("@/components/TextRevealAnimation"));
const FAQ = lazy(() => import("@/components/FAQ"));
const ComparisonSection = lazy(() => import("@/components/ComparisonSection"));
const OurCampusSection = lazy(() => import("@/components/OurCampusSection"));
const CertificatesSection = lazy(() => import("@/components/CertificatesSection"));

const CourseDetail = lazy(() => import("@/pages/CourseDetail"));
const CoursesPage = lazy(() => import("@/pages/CoursesPage"));
const CoursesPageNoida = lazy(() => import("@/pages/CoursesPageNoida"));
const PlacementPage = lazy(() => import("@/pages/PlacementPage"));
const BlogPage = lazy(() => import("@/pages/BlogPage"));
const RoadmapPage = lazy(() => import("@/pages/RoadmapPage"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const CareerGuidancePage = lazy(() => import("@/pages/CareerGuidancePage"));
const CareerLaunchPage = lazy(() => import("@/pages/CareerLaunchPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const PrivacyPolicy = lazy(() => import("@/pages/PrivacyPolicy"));
const TopTrainersPage = lazy(() => import("@/pages/TopTrainersPage"));
const NoidaInstitutePage = lazy(() => import("@/pages/NoidaInstitutePage"));
const TagPage = lazy(() => import("@/pages/TagPage"));
const AboutUsPage = lazy(() => import("@/pages/AboutUsPage"));
const AdityaSharmaPage = lazy(() => import("@/pages/AdityaSharmaPage"));
const AdityaDevopsTrainerPage = lazy(() => import("@/pages/AdityaDevopsTrainerPage"));
const AdityaCloudTrainerPage = lazy(() => import("@/pages/AdityaCloudTrainerPage"));
const SagarDigitalMarketingTrainerPage = lazy(
  () => import("@/pages/SagarDigitalMarketingTrainerPage")
);
const NitiPersonalDevelopmentTrainerPage = lazy(
  () => import("@/pages/NitiPersonalDevelopmentTrainerPage")
);
const SabaDataScienceTrainerPage = lazy(() => import("@/pages/SabaDataScienceTrainerPage"));
const AdityaCloudDevopsTrainerPage = lazy(() => import("@/pages/AdityaCloudDevopsTrainerPage"));
const SabaDataAnalyticsTrainerPage = lazy(() => import("@/pages/SabaDataAnalyticsTrainerPage"));
const AdityaDevopsTrainerPageNoida = lazy(() => import("@/pages/AdityaDevopsTrainerPageNoida"));
const AdityaCloudTrainerPageNoida = lazy(() => import("@/pages/AdityaCloudTrainerPageNoida"));
const AdityaCloudDevopsTrainerPageNoida = lazy(
  () => import("@/pages/AdityaCloudDevopsTrainerPageNoida")
);
const SagarDigitalMarketingTrainerPageNoida = lazy(
  () => import("@/pages/SagarDigitalMarketingTrainerPageNoida")
);
const NitiPersonalDevelopmentTrainerPageNoida = lazy(
  () => import("@/pages/NitiPersonalDevelopmentTrainerPageNoida")
);
const SabaDataScienceTrainerPageNoida = lazy(
  () => import("@/pages/SabaDataScienceTrainerPageNoida")
);
const SabaDataAnalyticsTrainerPageNoida = lazy(
  () => import("@/pages/SabaDataAnalyticsTrainerPageNoida")
);
const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const ServiceDetailPage = lazy(() => import("@/pages/ServiceDetailPage"));
const ServiceEnquiryPage = lazy(() => import("@/pages/ServiceEnquiryPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

function DeferredRender({ children, delay = 200 }: { children: ReactNode; delay?: number }) {
  const [show, setShow] = useState(delay === 0);
  useEffect(() => {
    if (delay === 0) return;
    const t = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  if (!show) return null;
  return <>{children}</>;
}

function HomePage() {
  return (
    <PageTransition>
      <SEOHead
        title="Top Institute for IT Training Courses in Delhi – Nexxtechs"
        description="Nexxtechs is the No.1 IT Training Institute in Delhi offering top-notch courses, expert trainers, 100% placement assistance, and affordable fees."
        canonical="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "NexxTechs",
          url: "https://www.nexxtechs.com",
          logo: "https://www.nexxtechs.com/logo.jpeg",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "IT Training Courses",
            itemListElement: [
              {
                "@type": "Course",
                name: "Java Full Stack",
                provider: { "@type": "Organization", name: "NexxTechs" },
              },
              {
                "@type": "Course",
                name: "Python Full Stack",
                provider: { "@type": "Organization", name: "NexxTechs" },
              },
              {
                "@type": "Course",
                name: "MERN Stack",
                provider: { "@type": "Organization", name: "NexxTechs" },
              },
              {
                "@type": "Course",
                name: "Data Science",
                provider: { "@type": "Organization", name: "NexxTechs" },
              },
              {
                "@type": "Course",
                name: "Data Analytics",
                provider: { "@type": "Organization", name: "NexxTechs" },
              },
              {
                "@type": "Course",
                name: "Cloud Computing",
                provider: { "@type": "Organization", name: "NexxTechs" },
              },
              {
                "@type": "Course",
                name: "Cyber Security",
                provider: { "@type": "Organization", name: "NexxTechs" },
              },
              {
                "@type": "Course",
                name: "DevOps",
                provider: { "@type": "Organization", name: "NexxTechs" },
              },
              {
                "@type": "Course",
                name: "Digital Marketing",
                provider: { "@type": "Organization", name: "NexxTechs" },
              },
              {
                "@type": "Course",
                name: "UI/UX Design",
                provider: { "@type": "Organization", name: "NexxTechs" },
              },
              {
                "@type": "Course",
                name: "SAP Masterclass",
                provider: { "@type": "Organization", name: "NexxTechs" },
              },
            ],
          },
        }}
      />
      <HeroSection />
      <Suspense fallback={<div className="h-96" />}>
        <CoursesGrid limit={6} showMoreButton={true} />
      </Suspense>
      <DeferredRender delay={150}>
        <Suspense fallback={null}>
          <CareerTransformation />
        </Suspense>
        <Suspense fallback={null}>
          <OurCampusSection />
        </Suspense>
        <Suspense fallback={null}>
          <CertificatesSection />
        </Suspense>
        <Suspense fallback={null}>
          <VideoTestimonials />
        </Suspense>
        <Suspense fallback={null}>
          <WhyChooseUs />
        </Suspense>
        <Suspense fallback={null}>
          <ComparisonSection />
        </Suspense>
        <Suspense fallback={null}>
          <StudentProjects />
        </Suspense>
        <Suspense fallback={null}>
          <PlacementSuccess />
        </Suspense>
        <Suspense fallback={null}>
          <TrainingPartners />
        </Suspense>
        <Suspense fallback={null}>
          <EnquiryForm buttonText="Book Free Demo" />
        </Suspense>
        <Suspense fallback={null}>
          <TextRevealAnimation />
        </Suspense>
        <Suspense fallback={null}>
          <FAQ />
        </Suspense>
      </DeferredRender>
    </PageTransition>
  );
}

function PublicLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const isCoursePage = location.pathname.startsWith("/course");

  return (
    <div
      className="min-h-screen bg-transparent transition-colors duration-300 relative z-0 overflow-x-clip w-full max-w-[100vw]"
      data-testid="app-root"
    >
      <Header />
      <main className="relative z-10 w-full overflow-hidden">
        <Suspense fallback={<LoadingFallback />}>{children}</Suspense>
      </main>
      {!isHomePage && !isCoursePage && (
        <Suspense fallback={null}>
          <ExploreMore />
        </Suspense>
      )}
      <Footer />
      <DeferredRender delay={1500}>
        <Suspense fallback={null}>
          <FloatingButtons />
        </Suspense>
        <Suspense fallback={null}>
          <GoogleReviewBar />
        </Suspense>
        <Suspense fallback={null}>
          <PopupEnquiry />
        </Suspense>
      </DeferredRender>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<HomePage />} />
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/courses-noida" element={<CoursesPageNoida />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/services/service-enquiry" element={<ServiceEnquiryPage />} />
      <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
      <Route path="/service-enquiry" element={<ServiceEnquiryPage />} />
      <Route path="/career-launch" element={<CareerLaunchPage />} />
      <Route path="/career-launch-noida" element={<CareerLaunchPage />} />
      <Route path="/placement" element={<PlacementPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/:id" element={<BlogPost />} />
      <Route path="/roadmap" element={<RoadmapPage />} />
      <Route path="/roadmap-noida" element={<RoadmapPage />} />
      <Route path="/career-guidance" element={<CareerGuidancePage />} />
      <Route path="/tag/:tagSlug" element={<TagPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/contact-noida" element={<ContactPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/about-us" element={<AboutUsPage />} />
      <Route path="/about-us-noida" element={<AboutUsPage />} />
      <Route path="/about-noida" element={<AboutUsPage />} />
      <Route path="/about" element={<AboutUsPage />} />
      <Route path="/about-institute" element={<AboutUsPage />} />
      <Route path="/aditya-sharma" element={<AdityaSharmaPage />} />
      <Route path="/about-founder" element={<AdityaSharmaPage />} />
      <Route path="/aditya-sharma-ceo-founder-nexxtechs" element={<AdityaSharmaPage />} />
      <Route path="/founder-aditya-sharma" element={<Navigate to="/aditya-sharma" replace />} />
      <Route path="/ceo-aditya-sharma" element={<Navigate to="/aditya-sharma" replace />} />
      <Route path="/best-devops-trainer-in-delhi" element={<AdityaDevopsTrainerPage />} />
      <Route path="/best-cloud-computing-trainer-in-delhi" element={<AdityaCloudTrainerPage />} />
      <Route
        path="/best-cloud-devops-trainer-in-delhi"
        element={<AdityaCloudDevopsTrainerPage />}
      />
      <Route
        path="/best-digital-marketing-trainer-in-delhi"
        element={<SagarDigitalMarketingTrainerPage />}
      />
      <Route
        path="/best-personal-development-trainer-in-delhi"
        element={<NitiPersonalDevelopmentTrainerPage />}
      />
      <Route path="/best-data-science-trainer-in-delhi" element={<SabaDataScienceTrainerPage />} />
      <Route
        path="/best-data-analytics-trainer-in-delhi"
        element={<SabaDataAnalyticsTrainerPage />}
      />
      <Route path="/best-devops-trainer-in-noida" element={<AdityaDevopsTrainerPageNoida />} />
      <Route
        path="/best-cloud-computing-trainer-in-noida"
        element={<AdityaCloudTrainerPageNoida />}
      />
      <Route
        path="/best-cloud-devops-trainer-in-noida"
        element={<AdityaCloudDevopsTrainerPageNoida />}
      />
      <Route
        path="/best-digital-marketing-trainer-in-noida"
        element={<SagarDigitalMarketingTrainerPageNoida />}
      />
      <Route
        path="/best-personal-development-trainer-in-noida"
        element={<NitiPersonalDevelopmentTrainerPageNoida />}
      />
      <Route
        path="/best-data-science-trainer-in-noida"
        element={<SabaDataScienceTrainerPageNoida />}
      />
      <Route
        path="/best-data-analytics-trainer-in-noida"
        element={<SabaDataAnalyticsTrainerPageNoida />}
      />
      <Route path="/course/:slug" element={<CourseDetail />} />
      <Route path="/top-5-cloud-computing-trainers-in-india" element={<TopTrainersPage />} />
      <Route path="/top-5-devops-trainers-in-india" element={<TopTrainersPage />} />
      <Route path="/top-5-digital-marketing-trainers-in-india" element={<TopTrainersPage />} />
      <Route path="/top-5-cyber-security-trainers-in-india" element={<TopTrainersPage />} />
      <Route path="/top-5-personal-development-trainers-in-india" element={<TopTrainersPage />} />
      <Route path="/top-5-data-science-trainers-in-india" element={<TopTrainersPage />} />
      <Route path="/top-5-data-analytics-trainers-in-india" element={<TopTrainersPage />} />
      <Route path="/top-5-cloud-computing-trainers-in-noida" element={<TopTrainersPage />} />
      <Route path="/top-5-devops-trainers-in-noida" element={<TopTrainersPage />} />
      <Route path="/top-5-digital-marketing-trainers-in-noida" element={<TopTrainersPage />} />
      <Route path="/top-5-cyber-security-trainers-in-noida" element={<TopTrainersPage />} />
      <Route path="/best-cyber-security-trainer-in-noida" element={<TopTrainersPage />} />
      <Route path="/top-5-personal-development-trainers-in-noida" element={<TopTrainersPage />} />
      <Route path="/top-5-data-science-trainers-in-noida" element={<TopTrainersPage />} />
      <Route path="/top-5-data-analytics-trainers-in-noida" element={<TopTrainersPage />} />
      <Route path="/nexxtechs-noida" element={<NoidaInstitutePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Suspense fallback={<LoadingFallback />}>
          <PublicLayout>
            <AnimatedRoutes />
          </PublicLayout>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}
