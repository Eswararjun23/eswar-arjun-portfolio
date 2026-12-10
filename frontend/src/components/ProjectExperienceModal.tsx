import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { ProjectItem } from "../types/portfolio";

interface ProjectExperienceModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const SAMPLE_FILES = [
  { name: "brand-guidelines.pdf", size: "2.4 MB" },
  { name: "cricket-scores.xlsx", size: "310 KB" },
  { name: "profile-photo.png", size: "1.1 MB" },
  { name: "shopping-list.txt", size: "2 KB" },
  { name: "figma-export.zip", size: "18 MB" },
];

function generateQrCells(text: string): { x: number; y: number }[] {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < 21; y++) {
    for (let x = 0; x < 21; x++) {
      if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
      h ^= h << 13;
      h ^= h >>> 17;
      h ^= h << 5;
      if ((h & 3) > 0) cells.push({ x, y });
    }
  }
  return cells;
}

export function ProjectExperienceModal({
  project,
  onClose,
}: ProjectExperienceModalProps) {
  const [ledger, setLedger] = useState([
    { label: "Ravi · ₹250", done: false },
    { label: "Lakshmi · ₹120", done: false },
    { label: "Kiran · ₹480", done: false },
    { label: "Anita · ₹90", done: false },
  ]);
  const [ledgerInput, setLedgerInput] = useState("");
  const [score, setScore] = useState({ runs: 0, wickets: 0, balls: 0 });
  const [qrInput, setQrInput] = useState("https://eswar-arjun-portfolio.vercel.app");
  const [fileQuery, setFileQuery] = useState("");

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const demoNotes: Record<string, string> = {
    shopnote: "Try it: tap a name to mark it paid, or add an entry like Ravi 250.",
    "cricket-scorer": "Try it: score a few balls.",
    "qr-code-maker": "This preview shows the idea only. It is not a scannable code.",
    fileley: "Try it: search the sample files.",
  };

  const filteredFiles = SAMPLE_FILES.filter((f) =>
    f.name.toLowerCase().includes(fileQuery.toLowerCase())
  );

  const qrCells = generateQrCells(qrInput || "eswar");

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#141414] text-[#f4f1ea]"
        >
          <button
            type="button"
            onClick={onClose}
            className="fixed top-5 right-6 z-10 cursor-pointer rounded-full bg-[#f4f1ea] px-5 py-2.5 text-sm font-semibold text-[#141414] transition-colors hover:bg-[#ffe066]"
          >
            Close
          </button>

          <div className="mx-auto grid max-w-6xl gap-12 px-6 pt-24 pb-16 lg:grid-cols-2 lg:items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-sm font-semibold opacity-60">{project.category}</p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-6xl">
                {project.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed opacity-85 sm:text-lg">
                {project.description}
              </p>

              <ul className="mt-6 border-t border-white/20">
                {project.highlights.map((item) => (
                  <li key={item} className="border-b border-white/20 py-3 text-sm">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/30 px-3 py-1 text-xs font-medium opacity-85"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-[#f4f1ea] px-6 py-3 text-sm font-semibold text-[#141414] transition-colors hover:bg-[#ffe066]"
                  >
                    Visit live site
                  </a>
                )}
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[#f4f1ea]/50 px-6 py-3 text-sm font-semibold text-[#f4f1ea] transition-colors hover:bg-[#f4f1ea] hover:text-[#141414]"
                  >
                    View code on GitHub
                  </a>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
            >
              <div className="min-h-[340px] rounded-[22px] bg-[#fbfaf6] p-6 text-[#141414] shadow-2xl">
                {project.id === "shopnote" && (
                  <div>
                    <h4 className="font-display text-2xl font-bold">Khata book</h4>
                    <div className="mt-4 space-y-2">
                      {ledger.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setLedger((prev) =>
                              prev.map((row, i) =>
                                i === idx ? { ...row, done: !row.done } : row
                              )
                            )
                          }
                          className={`flex w-full cursor-pointer items-center justify-between rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm font-semibold transition-opacity ${
                            item.done ? "line-through opacity-45" : ""
                          }`}
                        >
                          <span>{item.label}</span>
                          <span>{item.done ? "✓" : "○"}</span>
                        </button>
                      ))}
                    </div>
                    <div className="mt-4 flex gap-2">
                      <input
                        value={ledgerInput}
                        onChange={(e) => setLedgerInput(e.target.value)}
                        placeholder="Name and amount (e.g. Suresh · ₹350)"
                        className="flex-1 rounded-xl border border-black/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-black"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!ledgerInput.trim()) return;
                          setLedger((prev) => [
                            ...prev,
                            { label: ledgerInput.trim(), done: false },
                          ]);
                          setLedgerInput("");
                        }}
                        className="cursor-pointer rounded-xl bg-[#141414] px-4 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                )}

                {project.id === "cricket-scorer" && (
                  <div>
                    <h4 className="font-display text-2xl font-bold">Match centre</h4>
                    <div className="mt-4 font-display text-7xl font-bold leading-none">
                      {score.runs}/{score.wickets}
                    </div>
                    <p className="mt-2 mb-5 text-sm font-semibold text-[#6b6760]">
                      Overs {Math.floor(score.balls / 6)}.{score.balls % 6}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["0", "1", "2", "4", "6", "W"].map((ball) => (
                        <button
                          key={ball}
                          type="button"
                          onClick={() =>
                            setScore((s) => ({
                              runs: ball === "W" ? s.runs : s.runs + Number(ball),
                              wickets: ball === "W" ? s.wickets + 1 : s.wickets,
                              balls: s.balls + 1,
                            }))
                          }
                          className="cursor-pointer rounded-xl bg-[#141414] px-4 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
                        >
                          {ball}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setScore({ runs: 0, wickets: 0, balls: 0 })}
                        className="cursor-pointer rounded-xl border border-black/20 px-4 py-2.5 text-sm font-semibold text-[#141414] hover:bg-black/5"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                )}

                {project.id === "qr-code-maker" && (
                  <div>
                    <h4 className="font-display text-2xl font-bold">QR Code Maker</h4>
                    <input
                      value={qrInput}
                      onChange={(e) => setQrInput(e.target.value)}
                      placeholder="Text or link"
                      className="mt-4 w-full rounded-xl border border-black/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-black"
                    />
                    <svg
                      viewBox="-1 -1 23 23"
                      fill="#141414"
                      aria-label="QR preview"
                      className="mx-auto mt-4 block w-56"
                    >
                      {qrCells.map((c, idx) => (
                        <rect
                          key={idx}
                          x={c.x}
                          y={c.y}
                          width="1"
                          height="1"
                        />
                      ))}
                      {[
                        [0, 0],
                        [14, 0],
                        [0, 14],
                      ].map(([px, py], idx) => (
                        <g key={idx}>
                          <rect x={px} y={py} width="7" height="7" />
                          <rect x={px + 1} y={py + 1} width="5" height="5" fill="#fbfaf6" />
                          <rect x={px + 2} y={py + 2} width="3" height="3" />
                        </g>
                      ))}
                    </svg>
                  </div>
                )}

                {project.id === "fileley" && (
                  <div>
                    <h4 className="font-display text-2xl font-bold">My files</h4>
                    <input
                      value={fileQuery}
                      onChange={(e) => setFileQuery(e.target.value)}
                      placeholder="Search files"
                      className="mt-4 w-full rounded-xl border border-black/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-black"
                    />
                    <div className="mt-4 space-y-2">
                      {filteredFiles.length > 0 ? (
                        filteredFiles.map((file) => (
                          <div
                            key={file.name}
                            className="flex items-center justify-between rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm font-medium"
                          >
                            <span>{file.name}</span>
                            <span className="text-xs opacity-60">{file.size}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm opacity-60">No files match.</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
              {demoNotes[project.id] && (
                <p className="mt-3 text-xs opacity-60">{demoNotes[project.id]}</p>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
