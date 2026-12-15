import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { openExternalUrl } from "@/lib/whatsapp";

const DEFAULT_BANNERS = {
  noida: {
    title: "🔥 Flat 50% OFF – Limited Time!",
    text: "🚀 Upgrade Your Skills with Demo Noida! 💻 Get FLAT 50% OFF on Professional IT Courses 🎓 Limited-Time Offer ⏰ Enroll Now! 🔥",
    link_url: "/contact-noida",
    link_text: "🎁 Claim 50% OFF",
    bg_color: "#84CC16",
    text_color: "#000000",
  },
  home: {
    title: "🔥 Flat 50% OFF – Limited Time!",
    text: "🔥 Limited Time Offer! Flat 50% Discount On All Master Programs 🔥 Free Demo Classes Available! ⭐",
    link_url: "/contact",
    link_text: "🎁 Claim 50% OFF",
    bg_color: "#84CC16",
    text_color: "#000000",
  },
};

export default function PromoBanner() {
  const location = useLocation();
  const navigate = useNavigate();
  const rawPath = (location.pathname || "").toLowerCase();
  const cleanPath = rawPath.replace(/\/+$/, "") || "/";
  const isBannerPage = cleanPath === "/" || cleanPath === "/demo-noida";
  const page = cleanPath === "/demo-noida" ? "noida" : "home";
  const [banner, setBanner] = useState(DEFAULT_BANNERS[page]);

  useEffect(() => {
    setBanner(DEFAULT_BANNERS[page]);
  }, [page]);

  if (!isBannerPage || !banner) return null;

  const handleConnectClick = () => {
    if (banner.link_url && banner.link_url.startsWith("http")) {
      openExternalUrl(banner.link_url);
    } else if (banner.link_url) {
      navigate(banner.link_url);
    } else {
      window.dispatchEvent(
        new CustomEvent("openPopupEnquiry", {
          detail: { bannerTitle: banner.title || banner.text },
        })
      );
    }
  };

  return (
    <aside
      role="complementary"
      aria-label="Promotional Announcement"
      className="sticky top-0 z-[90] w-full py-2 sm:py-3 shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-all duration-500 ease-in-out overflow-hidden flex items-center selection:bg-red-500 selection:text-white"
      style={{ backgroundColor: banner.bg_color || "#84CC16", color: banner.text_color || "#000000" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 animate-shimmer hidden sm:block" />

      <div className="max-w-[1440px] w-full mx-auto px-2 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 relative z-10">
        <div className="flex-1 overflow-hidden flex items-center mask-image-edges">
          <div className="whitespace-nowrap flex items-center gap-4 sm:gap-8 animate-marquee font-bold text-xs sm:text-base md:text-lg tracking-wide">
            <span>{banner.text}</span>
            <span aria-hidden="true">★</span>
            <span>{banner.text}</span>
            <span className="hidden sm:inline" aria-hidden="true">★</span>
            <span className="hidden sm:inline" aria-hidden="true">{banner.text}</span>
            <span className="hidden lg:inline" aria-hidden="true">★</span>
            <span className="hidden lg:inline" aria-hidden="true">{banner.text}</span>
          </div>
        </div>

        <div className="flex-shrink-0">
          <button
            onClick={handleConnectClick}
            className="group relative inline-flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-black uppercase tracking-wider transition-all whitespace-nowrap bg-white/20 hover:bg-white/30 backdrop-blur-sm px-3 py-1.5 sm:px-5 sm:py-2 rounded-full overflow-hidden shadow-lg cursor-pointer"
            style={{ color: banner.text_color || "#000000", border: `1px solid ${banner.text_color}40` }}
          >
            <span className="relative z-10 flex items-center gap-1 sm:gap-2">
              {banner.link_text || "Connect Now"}
              <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" />
            </span>
          </button>
        </div>
      </div>

      <style>{`
        .mask-image-edges {
          mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
        }
        @keyframes marquee {
          0% { transform: translateX(10%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          transform: translateX(-100%);
          animation: shimmer 3s infinite;
        }
        @media (max-width: 768px) {
          .animate-marquee {
            animation-duration: 15s;
          }
        }
      `}</style>
    </aside>
  );
}
