const previewImages = import.meta.glob(
  ["./assets/responsive/*.jpg", "./assets/responsive/*.png"],
  {
    eager: true,
    import: "default",
    query: "?url",
  },
);

const previewWidths = [320, 640, 1280];

export function getArtworkPreview(name, extension = "jpg") {
  const sources = previewWidths.map((width) => {
    const path = `./assets/responsive/${name}-${width}.${extension}`;
    const src = previewImages[path];

    if (!src) {
      throw new Error(`Missing responsive artwork preview: ${path}`);
    }

    return { src, width };
  });

  return {
    src: sources[1].src,
    srcSet: sources.map(({ src, width }) => `${src} ${width}w`).join(", "),
  };
}
