import type React from "react";

interface ResponsiveImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  pexelsOptions?: { w?: number; h?: number; fit?: string };
  lazy?: boolean;
  priority?: boolean;
}

export default function ResponsiveImage({
  src,
  alt,
  className,
  lazy = true,
  priority = false,
  width,
  height,
  ...props
}: ResponsiveImageProps) {
  const loadingAttr = priority ? "eager" : lazy ? "lazy" : "eager";
  const fetchPriorityAttr = priority ? "high" : undefined;

  let finalSrc = src;
  if (src) {
    const lowerSrc = src.toLowerCase();
    if (
      lowerSrc.endsWith(".png") &&
      (lowerSrc.includes("course-images/") ||
        lowerSrc.includes("/ngo.png") ||
        lowerSrc.includes("/aura-chat-bot.png"))
    ) {
      finalSrc = src.replace(/\.png$/i, ".webp");
    }
  }

  return (
    <img
      src={finalSrc}
      alt={alt}
      className={className}
      loading={loadingAttr}
      fetchPriority={fetchPriorityAttr}
      decoding="async"
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      {...props}
    />
  );
}
