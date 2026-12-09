import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import { cn } from "../../lib/utils";

export function Spotlight({ className }: { className?: string }) {
  return (
    <svg
      className={cn(
        "animate-spotlight pointer-events-none absolute z-0 h-[140%] w-[140%] opacity-0 lg:w-[90%]",
        className
      )}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
    >
      <g filter="url(#spotlight-filter)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill="url(#spotlight-gradient)"
          fillOpacity="0.22"
        />
      </g>
      <defs>
        <filter
          id="spotlight-filter"
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="151" result="effect1_foregroundBlur" />
        </filter>
        <linearGradient id="spotlight-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BackgroundBeams({ className }: { className?: string }) {
  const paths = [
    "M-120 120 Q 320 40 760 220 T 1620 140",
    "M-100 280 Q 420 140 860 320 T 1680 260",
    "M-80 460 Q 380 340 900 480 T 1650 420",
    "M-150 620 Q 460 500 940 640 T 1700 580",
  ];

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <svg
        className="h-full w-full opacity-40"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
          </linearGradient>
        </defs>
        {paths.map((d, i) => (
          <React.Fragment key={i}>
            <path d={d} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            <motion.path
              d={d}
              stroke="url(#beam-grad)"
              strokeWidth="1.5"
              strokeDasharray="140 600"
              initial={{ strokeDashoffset: 740 }}
              animate={{ strokeDashoffset: -740 }}
              transition={{
                duration: 7 + i * 1.4,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.8,
              }}
            />
          </React.Fragment>
        ))}
      </svg>
    </div>
  );
}

interface CardSpotlightProps {
  children: React.ReactNode;
  className?: string;
}

export function CardSpotlight({ children, className }: CardSpotlightProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  const background = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.14), transparent 80%)`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-6 transition-colors duration-300 hover:border-cyan-500/40",
        className
      )}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export interface DockItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
}

export function FloatingDock({ items }: { items: DockItem[] }) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <nav
      aria-label="Floating navigation dock"
      className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2"
    >
      <div className="flex items-center gap-2 rounded-2xl border border-zinc-800/90 bg-zinc-950/85 px-3 py-2 shadow-2xl shadow-black/60 backdrop-blur-xl">
        {items.map((item) => (
          <a
            key={item.title}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
            onMouseEnter={() => setHovered(item.title)}
            onMouseLeave={() => setHovered(null)}
            aria-label={item.title}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900/80 text-zinc-300 transition-transform duration-200 hover:-translate-y-1.5 hover:scale-110 hover:bg-zinc-800 hover:text-cyan-300"
          >
            <AnimatePresence>
              {hovered === item.title && (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-xs font-medium text-zinc-100 shadow"
                >
                  {item.title}
                </motion.span>
              )}
            </AnimatePresence>
            {item.icon}
          </a>
        ))}
      </div>
    </nav>
  );
}
