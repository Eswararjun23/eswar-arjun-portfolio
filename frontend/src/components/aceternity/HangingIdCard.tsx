import { useEffect, useRef, useState } from "react";

interface HangingIdCardProps {
  name: string;
  role: string;
  focus?: string;
  email: string;
  handle: string;
  defaultPhotoUrl?: string;
  containerRef: React.RefObject<HTMLElement | null>;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function HangingIdCard({
  name,
  role,
  focus = "Frontend & UI/UX",
  email,
  handle,
  defaultPhotoUrl = "/eswar-photo.jpg",
  containerRef,
}: HangingIdCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const ropeRef = useRef<SVGPathElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [photoSrc, setPhotoSrc] = useState<string>(defaultPhotoUrl);
  const [isDragging, setIsDragging] = useState(false);

  const physics = useRef({
    x: 0,
    y: -640,
    vx: 0,
    vy: 0,
    drag: false,
    sx: 0,
    sy: 0,
    x0: 0,
    y0: 0,
    lx: 0,
    ly: 0,
    lt: 0,
    moved: 0,
    t: 0,
    last: 0,
  });

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    physics.current.last = performance.now();
    let rafId = 0;

    function getGeometry() {
      const card = cardRef.current;
      const container = containerRef.current;
      if (!card || !container) {
        return { w: 248, h: 430, cx: 124, top: 80, W: 1200, H: 680 };
      }
      const cardRect = card.getBoundingClientRect();
      const contRect = container.getBoundingClientRect();
      const cx = cardRect.left - contRect.left + cardRect.width / 2 - physics.current.x;
      const top = cardRect.top - contRect.top - physics.current.y;
      return {
        w: card.offsetWidth,
        h: card.offsetHeight,
        cx,
        top,
        W: container.clientWidth,
        H: container.clientHeight,
      };
    }

    function loop(now: number) {
      const p = physics.current;
      const dt = Math.min(0.033, (now - p.last) / 1000);
      p.last = now;
      p.t += dt;

      const g = getGeometry();
      if (!p.drag) {
        const k = reduceMotion ? 90 : 62;
        const c = reduceMotion ? 20 : 4.2;
        const tx = reduceMotion ? 0 : Math.sin(p.t * 1.2) * 6;
        for (let i = 0; i < 3; i++) {
          const h = dt / 3;
          p.vx += (-k * (p.x - tx) - c * p.vx) * h;
          p.vy += (-k * p.y - c * p.vy) * h;
          p.x += p.vx * h;
          p.y += p.vy * h;
        }
      }

      const r = clamp(p.x * 0.07 + p.vx * 0.012, -26, 26);
      if (cardRef.current) {
        cardRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${r}deg)`;
      }
      if (ropeRef.current) {
        const ex = g.cx + p.x;
        const ey = g.top + p.y;
        ropeRef.current.setAttribute(
          "d",
          `M ${g.cx} -12 Q ${g.cx + p.x * 0.55} ${ey * 0.55} ${ex} ${ey}`
        );
      }

      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [containerRef]);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const p = physics.current;
    p.drag = true;
    setIsDragging(true);
    p.moved = 0;
    p.sx = e.clientX;
    p.sy = e.clientY;
    p.x0 = p.x;
    p.y0 = p.y;
    p.lx = e.clientX;
    p.ly = e.clientY;
    p.lt = performance.now();
    p.vx = 0;
    p.vy = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const p = physics.current;
    if (!p.drag || !cardRef.current || !containerRef.current) return;

    const card = cardRef.current;
    const container = containerRef.current;
    const cardRect = card.getBoundingClientRect();
    const contRect = container.getBoundingClientRect();
    const cx = cardRect.left - contRect.left + cardRect.width / 2 - p.x;
    const top = cardRect.top - contRect.top - p.y;

    const now = performance.now();
    const dt = Math.max(1, now - p.lt) / 1000;
    p.moved = Math.max(p.moved, Math.abs(e.clientX - p.sx) + Math.abs(e.clientY - p.sy));
    p.x = clamp(p.x0 + e.clientX - p.sx, 12 - (cx - card.offsetWidth / 2), container.clientWidth - 12 - (cx + card.offsetWidth / 2));
    p.y = clamp(p.y0 + e.clientY - p.sy, 12 - top, container.clientHeight - 12 - top - card.offsetHeight);
    p.vx = clamp((e.clientX - p.lx) / dt, -1600, 1600);
    p.vy = clamp((e.clientY - p.ly) / dt, -1600, 1600);
    p.lx = e.clientX;
    p.ly = e.clientY;
    p.lt = now;
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    const p = physics.current;
    if (!p.drag) return;
    p.drag = false;
    setIsDragging(false);
    if (p.moved < 6 && (e.target as HTMLElement).closest("[data-photo-slot]")) {
      fileInputRef.current?.click();
    }
    if (performance.now() - p.lt > 80) {
      p.vx = 0;
      p.vy = 0;
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  const nameParts = name.split(" ");
  const firstName = nameParts[0] ?? name;
  const lastName = nameParts.slice(1).join(" ");

  return (
    <>
      <svg
        className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <path
          ref={ropeRef}
          fill="none"
          stroke="#141414"
          strokeWidth="16"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-30 flex flex-col items-center">
        <div
          ref={cardRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Draggable Developer ID card"
          style={{ transformOrigin: "50% 0", touchAction: "none" }}
          className={`relative w-[138px] min-[420px]:w-[168px] sm:w-[214px] lg:w-[248px] select-none rounded-[14px] sm:rounded-[16px] bg-[#fbfaf6] px-2.5 pt-2.5 pb-2.5 sm:px-4 sm:pt-4 sm:pb-4 text-[#141414] shadow-[0_24px_54px_rgba(0,0,0,0.45)] ring-1 ring-black/10 transition-shadow ${
            isDragging ? "cursor-grabbing shadow-[0_32px_68px_rgba(20,20,20,0.28)]" : "cursor-grab"
          }`}
        >
          <div className="absolute -top-3 left-1/2 h-4 w-11 -translate-x-1/2 rounded-[5px] bg-[#2a2a2a] shadow-md" />
          <div className="mx-auto mb-1 h-1.5 w-8 rounded-full bg-zinc-300" />

          <p className="mt-1 text-[9px] sm:text-[11px] font-semibold tracking-[0.02em] text-[#6b6760]">
            Developer ID, 2026
          </p>

          <div
            data-photo-slot
            title="Click to swap photo, or drag card"
            className="group relative my-1.5 sm:my-2 h-[118px] min-[420px]:h-[145px] sm:h-[200px] lg:h-[235px] overflow-hidden rounded-[8px] sm:rounded-[10px] bg-[#e4dfd2]"
          >
            <img
              src={photoSrc}
              alt={name}
              draggable={false}
              className="pointer-events-none h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="pointer-events-none absolute right-2 bottom-2 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              Tap to change photo
            </span>
          </div>

          <p className="font-display text-[18px] min-[420px]:text-[21px] sm:text-[26px] lg:text-[28px] font-bold leading-[0.94] tracking-[-0.02em] text-[#141414]">
            {firstName}
            {lastName ? (
              <>
                <br />
                {lastName}
              </>
            ) : null}
          </p>

          <p className="mt-1 text-[10px] sm:text-[13px] font-semibold text-[#141414]">
            {role}
          </p>

          <div className="mt-2 sm:mt-3 flex items-center justify-between border-t border-dotted border-[#333] pt-1.5 sm:pt-2 text-[9px] sm:text-[11px] font-semibold">
            <span className="text-[#6b6760]">Focus</span>
            <span className="truncate pl-1">{focus}</span>
          </div>
          <div className="mt-1.5 sm:mt-2 flex items-center justify-between border-t border-dotted border-[#333] pt-1.5 sm:pt-2 text-[9px] sm:text-[11px] font-semibold">
            <span className="text-[#6b6760]">GitHub</span>
            <span className="truncate pl-1">{handle}</span>
          </div>
          <div className="mt-1.5 sm:mt-2 flex items-center justify-between border-t border-dotted border-[#333] pt-1.5 sm:pt-2 text-[9px] sm:text-[11px] font-semibold">
            <span className="text-[#6b6760]">Email</span>
            <span className="truncate pl-1">{email}</span>
          </div>
        </div>

        <p className="mt-3 sm:mt-4 text-center font-mono text-[9px] sm:text-[11px] text-[#6b6760]">
          Drag card · Tap photo
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          hidden
        />
      </div>
    </>
  );
}
