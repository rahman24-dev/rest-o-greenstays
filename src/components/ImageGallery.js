"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";


const display = "font-[family-name:var(--font-fraunces)]";

export default function ImageGallery({ images, title }) {
  const [index, setIndex] = useState(0);
  const total = images.length;
  const many = total > 1;

  const go = (next) => setIndex((next + total) % total);

  return (
    <div className="rounded-3xl border border-[#064734]/10 bg-white p-2 shadow-xl shadow-[#064734]/10 sm:p-3">
      {/* Main image */}
      <div className="group relative aspect-4/3 overflow-hidden rounded-2xl bg-[#E0FFC2]/50 sm:aspect-video">
        <img
          src={images[index]}
          alt={`${title} - image ${index + 1} of ${total}`}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
        />

        {many && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#064734] shadow-md outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-[#064734]"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#064734] shadow-md outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-[#064734]"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>

            <span
              className={`${display} absolute bottom-3 left-3 rounded-full bg-[#064734]/85 px-3 py-1 text-xs font-medium text-[#E0FFC2] backdrop-blur-sm`}
            >
              {index + 1} / {total}
            </span>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {many && (
        <ul className="mt-2 flex gap-2 overflow-x-auto pb-1 sm:mt-3">
          {images.map((image, i) => (
            <li key={`${image}-${i}`} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
                className={`block h-16 w-24 overflow-hidden rounded-lg outline-none transition focus-visible:ring-2 focus-visible:ring-[#064734] ${
                  i === index
                    ? "ring-2 ring-[#064734] ring-offset-2"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}