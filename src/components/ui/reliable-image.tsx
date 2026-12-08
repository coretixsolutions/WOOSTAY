"use client";

import { useState, useCallback } from "react";
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  fallback?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
  onLoad?: () => void;
  onErrorCallback?: () => void;
};

export function ReliableImage({
  src,
  alt,
  className,
  fallback = "/images/fallbacks/image-unavailable.svg",
  sizes,
  priority = false,
  fill = false,
  width,
  height,
  style,
  onLoad,
  onErrorCallback,
}: Props) {
  const [error, setError] = useState(false);

  const handleError = useCallback(() => {
    setError(true);
    onErrorCallback?.();
  }, [onErrorCallback]);

  const handleLoad = useCallback(() => {
    onLoad?.();
  }, [onLoad]);

  const displaySrc = error ? fallback : src;

  return (
    <Image
      src={displaySrc}
      alt={alt}
      className={className}
      sizes={sizes}
      priority={priority}
      fill={fill}
      width={width}
      height={height}
      style={style}
      onError={handleError}
      onLoad={handleLoad}
    />
  );
}

export default ReliableImage;
