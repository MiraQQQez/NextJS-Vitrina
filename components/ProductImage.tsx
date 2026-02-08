'use client';

import React, { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSeed?: string;
}

export default function ProductImage({ src, alt, className, fallbackSeed }: ProductImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    target.src = `https://picsum.photos/seed/${fallbackSeed || 'fallback'}/400/300.jpg`;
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
