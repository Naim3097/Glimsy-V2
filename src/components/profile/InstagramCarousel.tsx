"use client";

import { useState } from "react";

interface Props {
  photos: string[];
  handle: string;
}

const MOCK_STATS = [
  { likes: "2.1k", comments: "48" },
  { likes: "3.4k", comments: "71" },
  { likes: "1.8k", comments: "33" },
  { likes: "4.2k", comments: "92" },
  { likes: "2.7k", comments: "55" },
  { likes: "1.5k", comments: "28" },
];

export default function InstagramCarousel({ photos, handle }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="mb-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          {/* Instagram gradient icon */}
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-tr from-yellow-400 via-rose-500 to-purple-600 shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-stone-900">@{handle}</p>
            <p className="text-[11px] text-stone-400">Instagram</p>
          </div>
        </div>

        <a
          href={`https://instagram.com/${handle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-rose-500 hover:text-rose-600 transition-colors"
        >
          View profile →
        </a>
      </div>

      {/* 3×2 photo grid */}
      <div className="grid grid-cols-3 gap-0.5 rounded-2xl overflow-hidden">
        {photos.slice(0, 6).map((src, i) => (
          <div
            key={i}
            className="relative aspect-square overflow-hidden bg-stone-100 cursor-pointer"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <img
              src={src}
              alt={`Instagram photo ${i + 1}`}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                hovered === i ? "scale-105" : "scale-100"
              }`}
            />

            {/* Hover overlay */}
            <div
              className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-4 transition-opacity duration-200 ${
                hovered === i ? "opacity-100" : "opacity-0"
              }`}
            >
              <span className="flex items-center gap-1.5 text-white text-sm font-semibold">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="white"
                  stroke="white"
                  strokeWidth="1.5"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {MOCK_STATS[i]?.likes}
              </span>
              <span className="flex items-center gap-1.5 text-white text-sm font-semibold">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="white"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                {MOCK_STATS[i]?.comments}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
