import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

export default function PageTransition({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsVisible(false);
    let timer: ReturnType<typeof setTimeout>;
    const frameId = requestAnimationFrame(() => {
      timer = setTimeout(() => setIsVisible(true), 10);
    });
    return () => {
      cancelAnimationFrame(frameId);
      if (timer) clearTimeout(timer);
    };
  }, [location.pathname]);

  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

  return (
    <div
      className={`transition-all duration-500 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0"
      } ${!isVisible && isMobile ? "translate-y-2" : !isVisible ? "translate-y-4" : ""}`}
    >
      {children}
    </div>
  );
}
