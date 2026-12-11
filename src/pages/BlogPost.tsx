import { useEffect } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Linkedin,
  MessageCircle,
  Instagram,
  ChevronRight,
  User,
  ArrowLeft,
  Clock,
  ArrowRight,
  BookOpen,
  Sparkles,
} from "lucide-react";
import PageTransition from "@/components/PageTransition";
import BLOG_DATA, { type BlogPostItem } from "@/data/blogData";
import COURSES_DATA, { type CourseData } from "@/data/coursesData";
import { useTheme } from "@/context/ThemeContext";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import Breadcrumbs from "@/components/Breadcrumbs";
import ResponsiveImage from "@/components/ResponsiveImage";

export default function BlogPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { dark } = useTheme();

  const stateBlog = (location.state as { blog?: BlogPostItem } | null)?.blog;
  const blog = stateBlog || BLOG_DATA.find((b) => b.id === id);
  const allBlogs = BLOG_DATA;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-28">
        <SEOHead
          title="Blog Post Not Found | NexxTechs Blog"
          description="The requested blog post could not be found or has been moved."
        />
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          Blog post not found
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md text-center">
          The article you are looking for might have been deleted, renamed, or is temporarily
          unavailable.
        </p>
        <Button onClick={() => navigate("/blog/")}>Back to Blog</Button>
      </div>
    );
  }

  const socialLinks = [
    { icon: Facebook, color: "hover:bg-blue-600", name: "Facebook" },
    { icon: Twitter, color: "hover:bg-sky-500", name: "X" },
    { icon: Linkedin, color: "hover:bg-blue-700", name: "LinkedIn" },
    { icon: MessageCircle, color: "hover:bg-green-500", name: "WhatsApp" },
    { icon: Instagram, color: "hover:bg-pink-600", name: "Instagram" },
  ];

  const isNoidaBlog = Boolean(
    blog.id?.includes("noida") || blog.title?.toLowerCase().includes("noida")
  );
  const blogKeywords: Record<string, string[]> = {
    "web-development": ["web-development"],
    "web-dev": ["web-development"],
    "full-stack": ["web-development", "mern-stack", "java-full-stack", "python-full-stack"],
    frontend: ["web-development"],
    backend: ["web-development"],
    mern: ["mern-stack"],
    "artificial-intelligence": ["data-science", "gen-ai"],
    "cyber-security": ["cyber-security"],
    "security-operations": ["cyber-security"],
    "ethical-hack": ["cyber-security"],
    "cyber-security-tools": ["cyber-security"],
    "cyber-security-career": ["cyber-security"],
    "data-science": ["data-science", "data-analytics"],
    "data-analytics": ["data-analytics"],
    "power-bi": ["data-analytics"],
    tableau: ["data-analytics"],
    "cloud-computing": ["cloud-computing"],
    aws: ["cloud-computing"],
    azure: ["cloud-computing"],
    devops: ["devops"],
    "digital-marketing": ["digital-marketing"],
    "ui-ux": ["ui-ux-design"],
    "graphic-design": ["graphic-design"],
    sap: ["sap-masterclass"],
    dsa: ["dsa", "dsa-with-java"],
  };

  const matchedSlugs = new Set<string>();
  Object.entries(blogKeywords).forEach(([keyword, slugs]) => {
    if (
      blog.id?.includes(keyword) ||
      blog.title?.toLowerCase().includes(keyword.replace(/-/g, " "))
    ) {
      slugs.forEach((s) => matchedSlugs.add(s));
    }
  });
  if (matchedSlugs.size === 0) {
    matchedSlugs.add("web-development");
  }

  const relatedCourse: CourseData =
    COURSES_DATA.find((c) => matchedSlugs.has(c.slug)) || COURSES_DATA[0];
  const baseCourseSlug = relatedCourse?.slug || "web-development";
  const courseTargetSlug = isNoidaBlog ? `${baseCourseSlug}-noida` : baseCourseSlug;

  let hasFirstP = false;
  let firstPart = "";
  let remainingPart = "";
  if (blog.content) {
    const pEnd = blog.content.indexOf("</p>");
    if (pEnd !== -1 && pEnd < blog.content.length - 10) {
      hasFirstP = true;
      firstPart = blog.content.substring(0, pEnd + 4);
      remainingPart = blog.content.substring(pEnd + 4);
    } else {
      firstPart = blog.content;
    }
  }

  const headingMatches = blog.content?.match(/<h2[^>]*>(.*?)<\/h2>/gi) || [];
  const headings = headingMatches.map((h) => h.replace(/<[^>]+>/g, ""));

  return (
    <PageTransition>
      <div className="min-h-screen bg-transparent pb-20 font-sans transition-colors duration-300">
        <SEOHead
          title={`${blog.title} | NexxTechs Blog`}
          description={
            blog.excerpt
              ? blog.excerpt.substring(0, 160)
              : `Read ${blog.title} on NexxTechs Blog – expert guides, career tips & IT training insights.`
          }
          canonical={`/blog/${id}`}
          keywords={blog.tags?.join(", ")}
          ogType="article"
          jsonLd={[
            {
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: blog.title,
              description: blog.excerpt,
              image: blog.image,
              author: { "@type": "Organization", name: "NexxTechs" },
              publisher: {
                "@type": "Organization",
                name: "NexxTechs",
                url: "https://www.nexxtechs.com",
              },
              datePublished: blog.date,
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `https://www.nexxtechs.com/blog/${id}`,
              },
            },
            ...(relatedCourse
              ? [
                  {
                    "@context": "https://schema.org",
                    "@type": "Course",
                    name: `${relatedCourse.title} Training in Delhi`,
                    description: relatedCourse.tagline,
                    url: `https://www.nexxtechs.com/course/${relatedCourse.slug}`,
                    provider: {
                      "@type": "Organization",
                      name: "NexxTechs",
                      sameAs: "https://www.nexxtechs.com",
                      address: {
                        "@type": "PostalAddress",
                        streetAddress: "B-54 Krishna Park",
                        addressLocality: "Vikaspuri, New Delhi",
                        postalCode: "110018",
                        addressCountry: "IN",
                      },
                    },
                    timeRequired: relatedCourse.duration,
                    educationalLevel: relatedCourse.level,
                    offers: {
                      "@type": "Offer",
                      category: "Fee-based",
                      priceCurrency: "INR",
                      price: "0",
                      url: `https://www.nexxtechs.com/course/${relatedCourse.slug}`,
                    },
                  },
                ]
              : []),
          ]}
        />
        <Breadcrumbs
          items={[
            { name: "Blog", path: "/blog" },
            { name: blog.title, path: `/blog/${id}` },
          ]}
        />

        <div className="max-w-[1440px] mx-auto px-6 pt-8 md:pt-12 w-full overflow-hidden box-border">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 w-full">
            <div className="lg:col-span-8 min-w-0 w-full overflow-hidden">
              <div className="flex items-center gap-4 text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">
                <span className="flex items-center gap-2">
                  <Clock size={16} className="text-[#84CC16]" /> {blog.date}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-white/10" />
                <span className="text-gray-500 dark:text-gray-400">by {blog.author}</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-10 leading-tight tracking-tight break-words hyphens-auto w-full">
                {blog.title}
              </h1>

              <div className="rounded-[32px] overflow-hidden mb-12 border border-gray-100 dark:border-white/5 shadow-2xl shadow-[#84CC16]/5">
                <ResponsiveImage
                  src={blog.image}
                  alt={`${blog.title} - NexxTechs IT Training Blog`}
                  className="w-full h-auto object-cover max-h-[300px] md:max-h-[500px]"
                  width={1200}
                  height={630}
                  priority={true}
                />
              </div>

              {headings.length >= 2 && (
                <div className="bg-[#F9FAFB] dark:bg-[#151515] border border-gray-200 dark:border-white/5 rounded-2xl p-6 mb-10">
                  <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-[0.15em] mb-4 flex items-center gap-2">
                    <BookOpen size={16} className="text-[#84CC16]" /> Table of Contents
                  </h3>
                  <ol className="space-y-2">
                    {headings.map((heading, i) => (
                      <li
                        key={i}
                        className="text-sm text-[#4B5563] dark:text-gray-400 hover:text-[#84CC16] transition-colors break-words whitespace-normal"
                      >
                        <span className="text-[#84CC16] font-bold mr-2">{i + 1}.</span>
                        {heading}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {hasFirstP ? (
                <>
                  <article
                    className={`prose md:prose-lg max-w-none w-full break-words overflow-hidden dark:prose-invert blog-article ${
                      dark
                        ? "prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400"
                        : "prose-headings:text-gray-900 prose-p:text-gray-600"
                    }`}
                    dangerouslySetInnerHTML={{ __html: firstPart }}
                  />

                  <div className="my-8 p-6 md:p-8 rounded-3xl bg-gradient-to-br from-[#84CC16]/15 via-black/80 to-[#111827] border-2 border-[#84CC16]/40 shadow-xl shadow-[#84CC16]/10 relative overflow-hidden not-prose">
                    <div className="absolute top-0 right-0 w-56 h-56 bg-[#84CC16]/10 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-2 max-w-xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#84CC16]/20 border border-[#84CC16]/40 text-[#84CC16] text-xs font-bold uppercase tracking-wider">
                          <Sparkles size={13} className="text-[#84CC16]" /> Recommended Industry
                          Program
                        </div>
                        <h3 className="text-xl md:text-2xl font-black text-white leading-tight">
                          Master {relatedCourse?.title || "Full Stack Web Development"} with
                          NexxTechs
                        </h3>
                        <p className="text-sm text-gray-300">
                          Live Industry Projects • 100% Placement Assistance •{" "}
                          {isNoidaBlog
                            ? "Sector 2, Noida Branch"
                            : "Vikaspuri & Janakpuri, Delhi Branch"}
                        </p>
                      </div>

                      <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
                        <Link
                          to={`/course/${courseTargetSlug}`}
                          className="px-6 py-3.5 rounded-full bg-[#84CC16] hover:bg-[#65A30D] text-black font-extrabold text-sm transition-all duration-200 shadow-lg shadow-[#84CC16]/25 hover:shadow-none flex items-center justify-center gap-2 group"
                        >
                          <span>Enroll in Batch</span>
                          <ArrowRight
                            size={15}
                            className="group-hover:translate-x-1 transition-transform"
                          />
                        </Link>
                        <Link
                          to={`/course/${courseTargetSlug}#curriculum`}
                          className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2"
                        >
                          <BookOpen size={15} />
                          <span>View Syllabus</span>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {remainingPart && (
                    <article
                      className={`prose md:prose-lg max-w-none w-full break-words overflow-hidden dark:prose-invert blog-article ${
                        dark
                          ? "prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400"
                          : "prose-headings:text-gray-900 prose-p:text-gray-600"
                      }`}
                      dangerouslySetInnerHTML={{ __html: remainingPart }}
                    />
                  )}
                </>
              ) : (
                <article
                  className={`prose md:prose-lg max-w-none w-full break-words overflow-hidden dark:prose-invert blog-article ${
                    dark
                      ? "prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400"
                      : "prose-headings:text-gray-900 prose-p:text-gray-600"
                  }`}
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                />
              )}

              {relatedCourse && (
                <div className="mt-14 pt-8 border-t border-gray-100 dark:border-white/5">
                  <h3 className="text-lg font-black text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                    <BookOpen size={18} className="text-[#84CC16]" /> Recommended Course
                  </h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
                    <Link
                      to={`/course/${courseTargetSlug}`}
                      className="group block bg-[#F9FAFB] dark:bg-[#151515] border border-gray-200 dark:border-white/5 rounded-2xl p-5 hover:border-[#84CC16]/40 transition-all duration-300 hover:-translate-y-1"
                    >
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-[#84CC16] transition-colors mb-2">
                        {relatedCourse.title}
                      </h4>
                      <p className="text-xs text-[#4B5563] dark:text-gray-400 line-clamp-2 mb-3">
                        {relatedCourse.tagline}
                      </p>
                      <span className="text-xs font-bold text-[#84CC16] flex items-center gap-1">
                        Explore Course <ArrowRight size={12} />
                      </span>
                    </Link>
                  </div>
                </div>
              )}

              <div className="mt-16 pt-8 border-t border-gray-100 dark:border-white/5">
                <div className="flex flex-wrap items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest">
                      Share this post:
                    </span>
                    <div className="flex items-center gap-2">
                      {socialLinks.map((social, i) => (
                        <button
                          key={i}
                          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400 ${social.color} hover:text-white hover:scale-110`}
                          title={social.name}
                          onClick={() => {
                            const url = encodeURIComponent(window.location.href);
                            if (social.name === "WhatsApp") {
                              window.open(
                                `https://wa.me/?text=${encodeURIComponent(blog.title + " ")}%20${url}`,
                                "_blank",
                                "noopener,noreferrer"
                              );
                            } else if (social.name === "LinkedIn") {
                              window.open(
                                `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
                                "_blank",
                                "noopener,noreferrer"
                              );
                            } else if (social.name === "X") {
                              window.open(
                                `https://twitter.com/intent/tweet?url=${url}&text=${encodeURIComponent(blog.title)}`,
                                "_blank",
                                "noopener,noreferrer"
                              );
                            } else {
                              navigator.clipboard?.writeText(window.location.href);
                            }
                          }}
                        >
                          <social.icon size={16} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <Link
                    to="/blog/"
                    className="flex items-center gap-2 text-sm font-bold text-[#84CC16] hover:underline uppercase tracking-widest group"
                  >
                    <ArrowLeft
                      size={16}
                      className="group-hover:-translate-x-1 transition-transform"
                    />{" "}
                    Back to Blogs
                  </Link>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-12 min-w-0 w-full">
              <div className="bg-white dark:bg-[#151515] p-8 rounded-[28px] border border-gray-100 dark:border-white/5 text-center group">
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <div className="absolute inset-0 bg-[#84CC16] rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
                  <div className="relative w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-[#84CC16] border-2 border-[#84CC16]/20">
                    <User size={40} fill="currentColor" />
                  </div>
                </div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white mb-1">
                  {blog.author}
                </h3>
                <p className="text-sm font-bold text-[#84CC16] uppercase tracking-widest mb-4">
                  Tech Academy
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  Empowering the next generation of tech professionals with industry-leading
                  roadmaps and expert-led training.
                </p>
              </div>

              <div className="space-y-6">
                <h4 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-[0.2em] border-b border-[#84CC16] pb-3 w-max">
                  Share This Post
                </h4>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social, i) => (
                    <button
                      key={i}
                      title={social.name}
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.href);
                      }}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 bg-white dark:bg-[#151515] border border-gray-100 dark:border-white/5 text-gray-500 dark:text-gray-400 ${social.color} hover:text-white hover:scale-105 shadow-sm`}
                    >
                      <social.icon size={20} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-[0.2em] border-b border-[#84CC16] pb-3 w-max">
                  Our Blogs
                </h4>
                <div className="space-y-4">
                  {allBlogs
                    .filter((b) => b.id !== blog.id)
                    .slice(0, 3)
                    .map((item) => (
                      <Link
                        key={item.id}
                        to={`/blog/${item.id}/`}
                        state={{ blog: item }}
                        className="group block"
                      >
                        <div className="flex gap-4 items-start">
                          <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-gray-100 dark:border-white/5">
                            <ResponsiveImage
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              pexelsOptions={{ w: 200 }}
                            />
                          </div>
                          <div className="flex-1">
                            <h5 className="text-sm font-bold text-gray-900 dark:text-white leading-tight group-hover:text-[#84CC16] transition-colors line-clamp-2">
                              {item.title}
                            </h5>
                            <span className="text-[10px] text-gray-400 font-bold uppercase mt-2 block">
                              {item.date}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-[0.2em] border-b border-[#84CC16] pb-3 w-max">
                  Archive
                </h4>
                <div className="relative group">
                  <select
                    aria-label="Blog Archive"
                    className={`w-full appearance-none px-4 py-3 rounded-xl border outline-none transition-all duration-300 ${
                      dark
                        ? "bg-[#151515] border-white/5 text-white"
                        : "bg-white border-gray-200 text-gray-900"
                    }`}
                  >
                    <option>All dates</option>
                    <option>February 2026</option>
                    <option>March 2026</option>
                    <option>April 2026</option>
                  </select>
                  <ChevronRight
                    size={16}
                    className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .blog-article h2 { font-weight: 900; margin-top: 2.5rem; margin-bottom: 1.5rem; font-size: 1.875rem; letter-spacing: -0.025em; }
        .blog-article h3 { font-weight: 800; margin-top: 2rem; margin-bottom: 1rem; font-size: 1.5rem; }
        .blog-article p { margin-bottom: 1.5rem; line-height: 1.8; }
        .blog-article ul, .blog-article ol { margin-bottom: 1.5rem; padding-left: 1.5rem; }
        .blog-article li { margin-bottom: 0.5rem; }
        .blog-article blockquote { border-left: 4px solid #84CC16; padding-left: 1.5rem; font-style: italic; margin: 2rem 0; background: #84CC1610; padding: 1.5rem; border-radius: 0 1rem 1rem 0; }
        .blog-article strong { color: #84CC16; }
        .blog-article img, .blog-article video, .blog-article iframe { max-width: 100%; height: auto; border-radius: 1rem; }
        .blog-article pre, .blog-article code { max-width: 100%; overflow-x: auto; white-space: pre-wrap; word-wrap: break-word; }
        .blog-article table { width: 100%; max-width: 100%; overflow-x: auto; display: block; }
      `,
        }}
      />
    </PageTransition>
  );
}
