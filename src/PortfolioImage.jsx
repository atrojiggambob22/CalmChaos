import { useState } from "react";
import { motion } from "motion/react";

function PortfolioImage({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  priority = false,
  className = "",
  style,
  motionProps,
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const aspectRatio = `${width} / ${height}`;
  const Image = motionProps ? motion.img : "img";
  const Fallback = motionProps ? motion.span : "span";

  if (failed) {
    return (
      <Fallback
        {...motionProps}
        className={`portfolio-image-fallback ${className}`.trim()}
        role="img"
        aria-label={alt || "Artwork preview unavailable"}
        style={{ aspectRatio, ...style }}
      />
    );
  }

  return (
    <Image
      {...motionProps}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`portfolio-image${loaded ? " is-loaded" : ""} ${className}`.trim()}
      style={{ aspectRatio, ...style }}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
    />
  );
}

export default PortfolioImage;
