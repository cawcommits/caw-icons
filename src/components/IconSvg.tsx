"use client";

import React from "react";
import { IconItem } from "@/types/icon";

interface IconSvgProps {
  icon: IconItem;
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}

export const IconSvg = React.memo(function IconSvg({
  icon,
  size = 24,
  color,
  strokeWidth = 1.8,
  className = "",
}: IconSvgProps) {
  const viewBox = icon.viewBox ?? "0 0 24 24";

  // Compute aspect-preserving width/height for wide brand wordmarks
  const parts = viewBox.split(/\s+/).map(Number);
  const vbW = parts[2] || 24;
  const vbH = parts[3] || 24;
  const ratio = vbW / vbH;
  const computedHeight = ratio > 1.35 ? Math.round(size * 0.92) : size;
  const computedWidth =
    ratio > 1.35 ? Math.round(computedHeight * ratio) : size;

  // Make gradient IDs unique per instance so multiple renders don't collide
  const uniqueSuffix = React.useId().replace(/:/g, "");
  let content = icon.svgContent;
  if (icon.fillMode === "brand" && content.includes('id="')) {
    content = content
      .replace(/id="([^"]+)"/g, `id="$1-${uniqueSuffix}"`)
      .replace(/url\(#([^)]+)\)/g, `url(#$1-${uniqueSuffix})`);
  }

  if (icon.fillMode === "stroke") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={computedWidth}
        height={computedHeight}
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        stroke={color ?? "currentColor"}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  if (icon.fillMode === "fill") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={computedWidth}
        height={computedHeight}
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid meet"
        fill={color ?? "currentColor"}
        className={className}
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={computedWidth}
      height={computedHeight}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
});
