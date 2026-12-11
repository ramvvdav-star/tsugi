import { Fragment } from "react";
import { useLocation, Navigate, Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import EnquiryForm from "@/components/EnquiryForm";
import topTrainersData from "@/data/topTrainersData";

export default function TopTrainersPage() {
  const location = useLocation();
  const fullSlug = location.pathname.replace(/^\/+|\/+$/g, "");
  const pageData = topTrainersData[fullSlug];

  if (!pageData) {
    return <Navigate to="/" replace />;
  }

  const category = pageData.title
    .replace("Top 5 Best ", "")
    .replace(/ Trainers? in .*/, "")
    .replace(/ Trainers?/, "");

  const extractCity = (locationStr: string, idx = 0) => {
    const techCities = ["Bangalore", "Pune", "Hyderabad", "Mumbai", "Chennai", "Gurgaon"];
    const fallbackCity = techCities[idx % techCities.length];

    if (!locationStr) return fallbackCity;
    const loc = locationStr.toLowerCase();
    if (loc.includes("noida")) return "Noida";
    if (loc.includes("delhi")) return "Delhi";
    if (loc.includes("bangalore") || loc.includes("bengaluru")) return "Bangalore";
    if (loc.includes("mumbai")) return "Mumbai";
    if (loc.includes("gurgaon") || loc.includes("gurugram")) return "Gurgaon";
    if (loc.includes("hyderabad")) return "Hyderabad";
    if (loc.includes("pune")) return "Pune";
    if (loc.includes("chennai")) return "Chennai";
    if (loc.includes("nexxtechs")) return "Delhi";

    let result = fallbackCity;
    const match = locationStr.match(/\((.*?)\)/);
    if (match) {
      const parts = match[1].split(",");
      result = parts[parts.length - 1].trim();
    }

    if (result.toLowerCase() === "india" || result.trim() === "") {
      return fallbackCity;
    }
    return result;
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-transparent pb-20 font-sans transition-colors duration-300">
        <SEOHead title={pageData.metaTitle} description={pageData.metaDescription} />

        <Breadcrumbs
          items={[
            { name: "Blog", path: "/blog" },
            {
              name: pageData.title.replace("(Delhi & Noida NCR)", "in Delhi"),
              path: `/${fullSlug}`,
            },
          ]}
        />

        <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 pb-12">
          <header className="mb-10">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              {pageData.title.includes("(Delhi & Noida NCR)") ? (
                <>
                  {pageData.title.replace("(Delhi & Noida NCR)", "in Delhi")}
                  <span className="block text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-200 mt-4 text-center">
                    {pageData.title.replace("in India (Delhi & Noida NCR)", "in Noida NCR")}
                  </span>
                </>
              ) : (
                pageData.title
              )}
            </h1>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              {pageData.intro}
            </p>
          </header>

          <div className="space-y-12 mb-16">
            {pageData.trainers.map((trainer: any, index: number) => (
              <section key={index} className="prose prose-lg max-w-none dark:prose-invert">
                <div className="mt-8 mb-4">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
                    {index + 1}. {trainer.name}{" "}
                    <span className="font-semibold text-gray-700 dark:text-gray-300">
                      (Best {category} Trainer in {extractCity(trainer.location, index)})
                    </span>
                  </h2>
                  <p className="text-base sm:text-lg font-semibold text-gray-600 dark:text-gray-400 flex flex-wrap gap-x-4 gap-y-2">
                    <span>Location: {trainer.location}</span>
                    {trainer.experience && (
                      <span className="text-[#84CC16]">| Experience: {trainer.experience}</span>
                    )}
                  </p>
                </div>

                {index === 0 && trainer.image && (
                  <img
                    src={trainer.image}
                    alt={`${trainer.name} - Top Trainer in ${trainer.location}`}
                    className="w-full h-auto rounded-lg shadow-sm mb-6 bg-gray-200 dark:bg-white/5"
                    loading="eager"
                    decoding="sync"
                  />
                )}

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg whitespace-pre-wrap">
                  {trainer.description}
                </p>
              </section>
            ))}
          </div>

          <div className="mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Frequently Asked Questions (FAQs)
            </h2>
            <div className="space-y-6">
              {pageData.faqs.map((faq: { q: string; a: string }, index: number) => (
                <div key={index}>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{faq.q}</h3>
                  <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-white/10 pt-8 mb-12">
            <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
              <span className="text-gray-600 dark:text-gray-400 mr-1">Tagged</span>
              {pageData.tags.map((tag: string, index: number) => {
                const t = tag.toLowerCase();
                let url: string;
                if (t === "aditya sharma devops expert") url = "/best-devops-trainer-in-delhi";
                else if (t === "aditya sharma cloud computing expert")
                  url = "/best-cloud-computing-trainer-in-delhi";
                else if (t === "sagar sir digital marketing expert")
                  url = "/best-digital-marketing-trainer-in-delhi";
                else if (t === "niti gupta personal development expert")
                  url = "/best-personal-development-trainer-in-delhi";
                else if (t === "saba hussain data science expert")
                  url = "/best-data-science-trainer-in-delhi";
                else {
                  const tagSlug = t.replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
                  url = `/tag/${tagSlug}`;
                }

                return (
                  <Fragment key={index}>
                    <Link
                      to={url}
                      className="text-[#c22757] dark:text-[#e83e8c] underline hover:text-[#9e1657] dark:hover:text-[#ff6baf] transition-colors"
                    >
                      {t}
                    </Link>
                    {index < pageData.tags.length - 1 && ", "}
                  </Fragment>
                );
              })}
            </p>
          </div>

          <div className="border-t border-gray-200 dark:border-white/10 pt-12 pb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Explore Other Training Modules
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.keys(topTrainersData)
                .filter((key) => key !== fullSlug)
                .map((key) => (
                  <Link
                    key={key}
                    to={`/${key}`}
                    className="p-4 rounded-xl border border-gray-200 dark:border-white/10 hover:border-[#84CC16] dark:hover:border-[#84CC16] bg-gray-50 dark:bg-white/5 hover:bg-[#84CC16]/5 transition-colors group flex items-center justify-between"
                  >
                    <span className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-[#84CC16] transition-colors">
                      {topTrainersData[key].title}
                    </span>
                    <span className="text-[#84CC16] font-bold ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      &rarr;
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        </article>

        <EnquiryForm />
      </div>
    </PageTransition>
  );
}
