import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const EDGE_FADE = {
  maskImage:
    "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
};

/**
 * An auto-scrolling horizontal row that can also be dragged/swiped by hand
 * or stepped through with the left/right arrow buttons. `children` is
 * rendered twice back-to-back so the scroll position can wrap seamlessly
 * once it passes the halfway point.
 */
export default function SlidingRow({
  children,
  speed = 45,
  gap = "gap-7",
  className = "",
  edgeFade = true,
  arrows = true,
}) {
  const scrollerRef = useRef(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartX = useRef(0);
  const dragStartScroll = useRef(0);
  const resumeTimer = useRef(null);
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;

    // Start roughly a quarter of the way in so the row never opens on a hard edge.
    el.scrollLeft = el.scrollWidth / 4;

    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = now - last;
      last = now;
      if (!pausedRef.current && !draggingRef.current) {
        el.scrollLeft += (speed * dt) / 1000;
      }
      // Wrap-correction always runs, even mid-smooth-scroll from an arrow click.
      const half = el.scrollWidth / 2;
      if (el.scrollLeft >= half) el.scrollLeft -= half;
      else if (el.scrollLeft < 0) el.scrollLeft += half;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  const wrapScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (el.scrollLeft >= half) el.scrollLeft -= half;
    else if (el.scrollLeft < 0) el.scrollLeft += half;
  };

  const pauseThenResume = () => {
    pausedRef.current = true;
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      pausedRef.current = false;
    }, 1200);
  };

  const onPointerDown = (e) => {
    const el = scrollerRef.current;
    if (!el || e.pointerType !== "mouse") {
      pauseThenResume();
      return;
    }
    draggingRef.current = true;
    setGrabbing(true);
    dragStartX.current = e.clientX;
    dragStartScroll.current = el.scrollLeft;
    el.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!draggingRef.current) return;
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollLeft = dragStartScroll.current - (e.clientX - dragStartX.current);
  };

  const endDrag = () => {
    if (draggingRef.current) {
      draggingRef.current = false;
      setGrabbing(false);
      wrapScroll();
    }
    pauseThenResume();
  };

  const step = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
    pauseThenResume();
  };

  return (
    <div className="relative">
      {arrows && (
        <ArrowButton direction="left" onClick={() => step(-1)} />
      )}

      <div
        ref={scrollerRef}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          if (!draggingRef.current) pausedRef.current = false;
          endDrag();
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={edgeFade ? EDGE_FADE : undefined}
        className={`no-scrollbar flex touch-pan-x overflow-x-auto overscroll-x-contain select-none ${
          grabbing ? "cursor-grabbing" : "cursor-grab"
        } ${className}`}
      >
        <div className={`flex shrink-0 ${gap}`}>{children}</div>
        <div className={`flex shrink-0 ${gap}`} aria-hidden="true">
          {children}
        </div>
      </div>

      {arrows && (
        <ArrowButton direction="right" onClick={() => step(1)} />
      )}
    </div>
  );
}

function ArrowButton({ direction, onClick }) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "left" ? "Scroll left" : "Scroll right"}
      className={`absolute top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface text-primary shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)] transition-all duration-200 hover:scale-110 hover:border-primary hover:bg-primary hover:text-on-primary active:scale-95 sm:h-12 sm:w-12 ${
        direction === "left" ? "left-2 sm:left-4 lg:left-8" : "right-2 sm:right-4 lg:right-8"
      }`}
    >
      <Icon size={20} strokeWidth={2.5} />
    </button>
  );
}
