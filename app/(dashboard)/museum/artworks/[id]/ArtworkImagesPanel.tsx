"use client";

import Image from "next/image";
import { useState } from "react";

interface ArtworkImagesPanelProps {
  images: string[];
}

export default function ArtworkImagesPanel({
  images,
}: ArtworkImagesPanelProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (images.length === 0) {
    return <p className="text-gray-500">No images available</p>;
  }

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="relative w-full aspect-square rounded-lg overflow-hidden border">
        <Image
          src={images[selectedIndex]}
          alt={`Artwork image ${selectedIndex + 1}`}
          fill
          className="object-contain"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((url, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`relative w-16 h-16 rounded-md overflow-hidden border-2 flex-shrink-0 ${
                index === selectedIndex
                  ? "border-blue-500"
                  : "border-transparent hover:border-gray-300"
              }`}
            >
              <Image
                src={url}
                alt={`Thumbnail ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
