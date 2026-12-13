import { useState } from "react";
import family from "./assets/family.PNG";
import sorrow from "./assets/sorrow.PNG";
import oldlady from "./assets/oldlady.PNG";
import Nigeria from "./assets/Nigeria.PNG";
import purple from "./assets/purple.PNG";
import PortfolioImage from "./PortfolioImage";
import { getArtworkPreview } from "./artworkSources";
import { ease, view } from "./motion";

const artworks = [
  { name: "family", original: family, width: 6480, height: 8100 },
  { name: "sorrow", original: sorrow, width: 6480, height: 8100 },
  { name: "oldlady", original: oldlady, width: 6480, height: 8100 },
  { name: "Nigeria", original: Nigeria, width: 8100, height: 6480 },
  { name: "purple", original: purple, width: 8100, height: 6480 },
];

const INITIAL_ARTWORKS = 5;
const ARTWORKS_PER_PAGE = 5;

function ArtworkLink({ artwork, className = "", style, sizes, delay = 0 }) {
  const preview = getArtworkPreview(artwork.name);

  return (
    <a
      className={`artwork-link ${className}`.trim()}
      href={artwork.original}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open full-size illustration ${artwork.name}`}
    >
      <PortfolioImage
        {...preview}
        sizes={sizes}
        width={artwork.width}
        height={artwork.height}
        alt=""
        style={style}
        motionProps={{
          initial: {
            opacity: 0,
            y: 60,
            clipPath: "inset(0 0 100% 0 round 0px)",
          },
          whileInView: {
            opacity: 1,
            y: 0,
            clipPath: "inset(0 0 0 0 round 0px)",
          },
          viewport: view,
          transition: {
            opacity: { duration: 0.9, ease, delay },
            y: { duration: 1.1, ease, delay },
            clipPath: { duration: 1.5, ease, delay },
          },
        }}
      />
    </a>
  );
}

function ArtworkGallery() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_ARTWORKS);
  const visibleArtworks = artworks.slice(0, visibleCount);

  return (
    <>
      <div className="illustration">
        {visibleArtworks[0] && (
          <div className="illustration-feature">
            <ArtworkLink
              artwork={visibleArtworks[0]}
              className="artwork-feature-image"
              sizes="(max-width: 600px) 35vw, 40vw"
              delay={1.0}
            />
          </div>
        )}
        <div className="illustration-images" >
          {visibleArtworks[1] && (
            <ArtworkLink artwork={visibleArtworks[1]} sizes="(max-width: 600px) 35vw, 40vw" delay={1.18} />
          )}
          {visibleArtworks[2] && (
            <ArtworkLink artwork={visibleArtworks[2]} sizes="(max-width: 600px) 35vw, 40vw" delay={1.36} />
          )}
          <div>
            {visibleArtworks.slice(3, INITIAL_ARTWORKS).map((artwork, index) => (
              <ArtworkLink
                key={artwork.name}
                artwork={artwork}
                sizes="(max-width: 600px) 35vw, 40vw"
                delay={1.54 + (index * 0.18)}
              />
            ))}
          </div>
        </div>
      </div>

      {visibleArtworks.length > INITIAL_ARTWORKS && (
        <div className="illustration-more">
          {visibleArtworks.slice(INITIAL_ARTWORKS).map((artwork, index) => (
            <ArtworkLink
              key={artwork.name}
              artwork={artwork}
              sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 360px"
              delay={1.9 + (index * 0.18)}
            />
          ))}
        </div>
      )}

      {visibleCount < artworks.length && (
        <button
          className="gallery-load-more"
          type="button"
          onClick={() =>
            setVisibleCount((count) => Math.min(count + ARTWORKS_PER_PAGE, artworks.length))
          }
        >
          Load more illustrations
        </button>
      )}
    </>
  );
}

export default ArtworkGallery;
