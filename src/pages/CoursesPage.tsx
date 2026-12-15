import CoursesGrid from "@/components/CoursesGrid";
import PageTransition from "@/components/PageTransition";
import TrainingPartners from "@/components/TrainingPartners";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import COURSES_DATA from "@/data/coursesData";

export default function CoursesPage() {
  const baseCourses = COURSES_DATA.filter((c) => !c.slug.endsWith("-noida"));
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "IT Training Courses at Demo",
    description: "Explore 50+ industry-focused IT training courses at Demo Vikaspuri Delhi",
    numberOfItems: baseCourses.length,
    itemListElement: baseCourses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: course.title,
      url: `https://www.demo.com/course/${course.slug}`,
      item: {
        "@type": "Course",
        name: course.title,
        description: course.tagline,
        url: `https://www.demo.com/course/${course.slug}`,
        provider: {
          "@type": "Organization",
          name: "Demo",
          sameAs: "https://www.demo.com",
        },
        timeRequired: course.duration,
        educationalLevel: course.level,
        offers: {
          "@type": "Offer",
          category: "Fee-based",
          priceCurrency: "INR",
          price: "0",
          url: `https://www.demo.com/course/${course.slug}`,
        },
      },
    })),
  };

  return (
    <PageTransition>
      <SEOHead
        title="Top IT Training Courses in Vikaspuri & Janakpuri, Delhi | Demo"
        description="Browse industry-focused IT training courses at Demo Vikaspuri & Janakpuri, Delhi. Master Web Dev, Data Science, Cyber Security & AI with live projects. Enroll today!"
        canonical="/courses"
        jsonLd={itemListSchema}
      />
      <Breadcrumbs items={[{ name: "Courses", path: "/courses" }]} />
      <div className="min-h-screen">
        <h1 className="sr-only">IT Training Courses at Demo</h1>
        <CoursesGrid />
        <TrainingPartners />
      </div>
    </PageTransition>
  );
}
