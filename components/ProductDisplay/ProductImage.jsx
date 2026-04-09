import * as React from "react";


export function ProductImage({ src, alt }) {
  return (
    <img
      loading="lazy"
      src={src}
      alt={alt}
      className="object-contain aspect-square"
    />
  );
}