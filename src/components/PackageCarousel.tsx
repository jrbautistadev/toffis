"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import type { business } from "@/config/business";

export default function PackageCarousel({
  sheets,
}: {
  sheets: typeof business.packages.sheets;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const sheet = index === null ? null : sheets[index];

  function move(step: number) {
    setIndex((current) =>
      current === null
        ? null
        : (current + step + sheets.length) % sheets.length,
    );
  }

  return (
    <>
      <div className="package-grid">
        {sheets.map((item, i) => (
          <article key={item.src}>
            <a
              className="package-sheet"
              href={item.src}
              aria-haspopup="dialog"
              onClick={(event) => {
                if (
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                event.currentTarget.focus({ preventScroll: true });
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <Image
                src={item.src}
                alt=""
                width={1414}
                height={2000}
                sizes="(max-width: 540px) 95vw, (max-width: 959px) 48vw, 300px"
              />
              <h3>
                {item.title}
                <ZoomIn size={19} aria-hidden="true" />
              </h3>
            </a>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="package-viewer"
        aria-label="Package sheet viewer"
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {sheet &&
            index !== null &&
            `${sheet.title} · ${index + 1} of ${sheets.length}`}
        </span>
        <button
          type="button"
          className="viewer-close"
          aria-label="Close viewer"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>

        {sheet && (
          <Image
            src={sheet.src}
            alt={sheet.title}
            width={1414}
            height={2000}
            unoptimized
          />
        )}
        <button
          className="viewer-prev"
          type="button"
          aria-label="Previous sheet"
          onClick={() => move(-1)}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          className="viewer-next"
          type="button"
          aria-label="Next sheet"
          onClick={() => move(1)}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
