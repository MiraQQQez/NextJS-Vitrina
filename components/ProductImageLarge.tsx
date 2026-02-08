'use client';

import React, { useState } from 'react';

interface ProductImageLargeProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSeed?: string;
}

export default function ProductImageLarge({ src, alt, className, fallbackSeed }: ProductImageLargeProps) {
  const [imgSrc, setImgSrc] = useState(src);

  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    target.src = `https://picsum.photos/seed/${fallbackSeed || 'fallback'}/600/600.jpg`;
  };

  return (
    <img 
      src={imgSrc} 
      alt={alt}
      className={className}
      onError={handleError}
    />
  );
}
