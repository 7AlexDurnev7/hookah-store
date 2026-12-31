"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { LoaderCircle, Pause, Play, Plus, RotateCcw } from "lucide-react";

type ViewMode = "spin" | "zoom";

type Product360ViewerProps = {
  imageUrl: string;
  frames360?: string[];
  alt: string;
};

type DragState = {
  pointerId: number;
  lastX: number;
  remainder: number;
};

type TapState = {
  pointerId: number;
  x: number;
  y: number;
};

const PIXELS_PER_FRAME = 12;

function wrapIndex(index: number, total: number) {
  return ((index % total) + total) % total;
}

function useFinePointer() {
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFinePointer(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return finePointer;
}

export function Product360Viewer({
  imageUrl,
  frames360,
  alt,
}: Product360ViewerProps) {
  const sequence = useMemo(
    () => (frames360 && frames360.length > 1 ? frames360 : []),
    [frames360],
  );
  const total = sequence.length;
  const finePointer = useFinePointer();
  const imageRef = useRef<HTMLImageElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const tapRef = useRef<TapState | null>(null);
  const [frameIndex, setFrameIndex] = useState(0);
  const [mode, setMode] = useState<ViewMode>("spin");
  const [playing, setPlaying] = useState(false);
  const [hintVisible, setHintVisible] = useState(true);
  const [touchZoom, setTouchZoom] = useState(false);
  const [ready, setReady] = useState(total === 0);

  const zoomActive = mode === "zoom" && (finePointer || touchZoom);
  const angle = total > 1 ? (wrapIndex(frameIndex, total) / total) * 360 : 0;
  const src =
    total > 1 && ready ? sequence[wrapIndex(frameIndex, total)] : imageUrl;

  useEffect(() => {
    if (total <= 1) {
      return;
    }

    let cancelled = false;
    let loaded = 0;
    const images = sequence.map((frame) => {
      const image = new Image();
      const finish = () => {
        loaded += 1;
        if (!cancelled && loaded >= sequence.length) {
          setReady(true);
        }
      };
      image.onload = finish;
      image.onerror = finish;
      image.src = frame;
      return image;
    });

    return () => {
      cancelled = true;
      images.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [sequence, total]);

  useEffect(() => {
    if (!playing || mode !== "spin" || total <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setFrameIndex((current) => wrapIndex(current + 1, total));
    }, 90);

    return () => window.clearInterval(timer);
  }, [mode, playing, total]);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) {
      return;
    }

    image.style.transform = zoomActive ? "scale(2.2)" : "scale(1)";
    if (!zoomActive) {
      image.style.transformOrigin = "50% 50%";
    }
  }, [zoomActive]);

  function followZoom(event: ReactPointerEvent<HTMLDivElement>) {
    const image = imageRef.current;
    if (!image) {
      return;
    }

    const rect = image.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    const x = Math.min(
      100,
      Math.max(0, ((event.clientX - rect.left) / rect.width) * 100),
    );
    const y = Math.min(
      100,
      Math.max(0, ((event.clientY - rect.top) / rect.height) * 100),
    );
    image.style.transformOrigin = `${x}% ${y}%`;
    image.style.transform = "scale(2.2)";
  }

  function releasePointer(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragRef.current = null;
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (mode === "zoom") {
      if (event.pointerType === "mouse" && finePointer) {
        followZoom(event);
      } else {
        tapRef.current = {
          pointerId: event.pointerId,
          x: event.clientX,
          y: event.clientY,
        };
      }
      return;
    }

    if (total <= 1 || (event.pointerType === "mouse" && event.button !== 0)) {
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      lastX: event.clientX,
      remainder: 0,
    };
    setPlaying(false);
    setHintVisible(false);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (mode === "zoom") {
      if (event.pointerType === "mouse" && finePointer) {
        followZoom(event);
      }
      return;
    }

    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId || total <= 1) {
      return;
    }

    const delta = event.clientX - drag.lastX;
    drag.lastX = event.clientX;
    drag.remainder += delta;
    const steps = Math.trunc(drag.remainder / PIXELS_PER_FRAME);
    if (steps === 0) {
      return;
    }

    drag.remainder -= steps * PIXELS_PER_FRAME;
    setHintVisible(false);
    setPlaying(false);
    setFrameIndex((current) => wrapIndex(current + steps, total));
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const tap = tapRef.current;
    if (
      mode === "zoom" &&
      event.pointerType !== "mouse" &&
      tap &&
      tap.pointerId === event.pointerId
    ) {
      const distance = Math.hypot(event.clientX - tap.x, event.clientY - tap.y);
      if (distance < 10) {
        setTouchZoom((current) => !current);
      }
    }

    tapRef.current = null;
    releasePointer(event);
  }

  function selectMode(next: ViewMode) {
    setMode(next);
    if (next === "zoom") {
      setPlaying(false);
      setTouchZoom(false);
    }
  }

  const spinDisabled = total <= 1 || mode !== "spin";

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F8F9FA]">
      <div
        className={`relative min-h-0 flex-1 overflow-hidden ${
          mode === "zoom" ? "cursor-zoom-in" : "cursor-grab"
        }`}
        style={{ touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={releasePointer}
      >
        {/* Frames swap instantly; the optimizer would delay data-URI and WebP sequences. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imageRef}
          src={src}
          alt={alt}
          width={800}
          height={800}
          draggable={false}
          onDragStart={(event) => event.preventDefault()}
          className="h-full w-full object-contain select-none transition-transform duration-200 ease-out"
          style={{ touchAction: "pan-y" }}
        />
        {total > 1 && !ready ? (
          <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-white/85 px-2.5 py-1 text-xs text-[#52525B] backdrop-blur-sm">
            <LoaderCircle className="animate-spin" size={14} aria-hidden="true" />
            Кадры
          </div>
        ) : null}
        {total > 1 && mode === "spin" ? (
          <p
            className={`pointer-events-none absolute inset-x-4 bottom-4 text-center text-xs tracking-wide text-[#52525B] transition-opacity duration-500 ${
              hintVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            ← Потяните, чтобы покрутить →
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-[#E4E4E7] bg-white px-3 py-3">
        <div
          className="flex rounded-full border border-[#E4E4E7] bg-[#F8F9FA] p-1"
          role="group"
          aria-label="Режим просмотра"
        >
          <button
            type="button"
            aria-pressed={mode === "spin"}
            onClick={() => selectMode("spin")}
            className={`rounded-full px-3 py-1.5 text-xs font-medium ${
              mode === "spin"
                ? "bg-[#111827] text-white"
                : "text-[#52525B] hover:text-[#111827]"
            }`}
          >
            360°
          </button>
          <button
            type="button"
            aria-pressed={mode === "zoom"}
            aria-label="Лупа"
            onClick={() => selectMode("zoom")}
            className={`flex size-8 items-center justify-center rounded-full ${
              mode === "zoom"
                ? "bg-[#111827] text-white"
                : "text-[#52525B] hover:text-[#111827]"
            }`}
          >
            <Plus size={16} aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          aria-label={playing ? "Остановить вращение" : "Запустить вращение"}
          disabled={spinDisabled}
          onClick={() => setPlaying((current) => !current)}
          className="flex size-9 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#111827] hover:bg-[#F8F9FA] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {playing && mode === "spin" ? (
            <Pause size={16} aria-hidden="true" />
          ) : (
            <Play size={16} aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          aria-label="Сбросить ракурс"
          onClick={() => setFrameIndex(0)}
          disabled={total <= 1}
          className="flex size-9 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#111827] hover:bg-[#F8F9FA] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw size={16} aria-hidden="true" />
        </button>

        <div
          className="ml-auto flex items-center gap-2"
          aria-label={`Ракурс ${Math.round(angle)} градусов`}
        >
          <div className="h-1 w-16 overflow-hidden rounded-full bg-[#E4E4E7] sm:w-24">
            <div
              className="h-full bg-[#111827]"
              style={{ width: `${total > 1 ? (angle / 360) * 100 : 0}%` }}
            />
          </div>
          <span className="w-10 text-right text-xs text-[#52525B] tabular-nums">
            {Math.round(angle)}°
          </span>
        </div>
      </div>
    </div>
  );
}
