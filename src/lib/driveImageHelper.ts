'use client';

import { useEffect, useRef, useState } from 'react';

// utils/driveImageHelper.ts
export function getDriveImageUrl(url: string): string {
  if (!url) return "";

  const match = url.match(/[-\w]{25,}/);
  if (!match) return url;

  const fileId = match[0];

  // Return optimized Googleusercontent thumbnail (size adjustable)
  return `https://lh3.googleusercontent.com/d/${fileId}=w1000`;
}



export const getDriveImageSrc = (url: string): string => {
  const match = url.match(/[-\w]{25,}/);
  return match
    ? `https://drive.google.com/uc?export=view&id=${match[0]}`
    : url;
};


