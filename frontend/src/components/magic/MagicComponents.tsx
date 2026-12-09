import React from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.45,
  yOffset = 10,
}: BlurFadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface BorderBeamProps {
  className?: string;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
}

export function BorderBeam({
  className,
  duration = 7,
  colorFrom = "#22d3ee",
  colorTo = "#818cf8",
}: BorderBeamProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]",
        className
      )}
    >
      <motion.div
        className="absolute aspect-square w-24 bg-gradient-to-l from-[var(--color-from)] via-[var(--color-to)] to-transparent"
        style={
          {
            "--color-from": colorFrom,
            "--color-to": colorTo,
            offsetPath: "rect(0 auto auto 0 round 16px)",
          } as React.CSSProperties
        }
        animate={{ offsetDistance: ["0%", "100%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration }}
      />
    </div>
  );
}

interface ShimmerButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  shimmerColor?: string;
  background?: string;
  children: React.ReactNode;
}

export function ShimmerButton({
  shimmerColor = "#38bdf8",
  background = "rgba(15, 23, 42, 0.9)",
  className,
  children,
  ...props
}: ShimmerButtonProps) {
  return (
    <button
      style={
        {
          "--shimmer-color": shimmerColor,
          "--bg": background,
        } as React.CSSProperties
      }
      className={cn(
        "group relative z-0 inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white shadow-lg transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]",
        "bg-[var(--bg)]",
        className
      )}
      {...props}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [container-type:size]">
        <div className="animate-shimmer-slide absolute inset-0 h-[100cqh] [aspect-ratio:1]">
          <div className="animate-spin-around absolute -inset-full w-auto rotate-0 [background:conic-gradient(from_calc(270deg-(90deg*0.5)),transparent_0,var(--shimmer-color)_90deg,transparent_90deg)]" />
        </div>
      </div>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <div className="pointer-events-none absolute inset-[1px] -z-10 rounded-full bg-zinc-950/90" />
    </button>
  );
}

interface SparklesTextProps {
  children: React.ReactNode;
  className?: string;
}

const SPARKLES = [
  { top: "10%", left: "6%", delay: 0 },
  { top: "75%", left: "22%", delay: 0.5 },
  { top: "18%", left: "58%", delay: 0.9 },
  { top: "78%", left: "84%", delay: 0.3 },
  { top: "24%", left: "94%", delay: 1.1 },
];

export function SparklesText({ children, className }: SparklesTextProps) {
  return (
    <span className={cn("relative inline-block", className)}>
      {SPARKLES.map((s, idx) => (
        <motion.svg
          key={idx}
          viewBox="0 0 24 24"
          className="pointer-events-none absolute h-3.5 w-3.5 text-cyan-400"
          style={{ top: s.top, left: s.left }}
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.4, 1.15, 0.4],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            delay: s.delay,
            ease: "easeInOut",
          }}
        >
          <path
            fill="currentColor"
            d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41Z"
          />
        </motion.svg>
      ))}
      <span className="relative z-10">{children}</span>
    </span>
  );
}
