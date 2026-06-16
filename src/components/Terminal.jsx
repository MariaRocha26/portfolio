import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { TERMINAL_LINES } from '../data/content';

const TYPE_SPEED = 38; // ms per char
const LINE_PAUSE = 750; // pause after a line completes
const LOOP_PAUSE = 2600; // pause before restarting the loop

function Segments({ segments }) {
  return segments.map((s, i) => (
    <span key={i} className={s.c}>
      {s.t}
    </span>
  ));
}

export default function Terminal() {
  const reduce = useReducedMotion();
  const [completed, setCompleted] = useState([]); // finished lines (full segment arrays)
  const [current, setCurrent] = useState([]); // segments of the line being typed
  const timer = useRef(null);

  // Mutable cursor through the lines, kept in a ref so the loop is self-driving.
  const pos = useRef({ line: 0, seg: 0, char: 0 });

  useEffect(() => {
    if (reduce) return; // static render below

    const tick = () => {
      const { line, seg, char } = pos.current;
      const lineSegs = TERMINAL_LINES[line];
      const segDef = lineSegs[seg];

      // Build the in-progress line: completed segments + partial current segment.
      const partial = lineSegs.slice(0, seg).map((s) => ({ ...s }));
      partial.push({ ...segDef, t: segDef.t.slice(0, char) });
      setCurrent(partial);

      const nextChar = char + 1;

      if (nextChar > segDef.t.length) {
        // segment finished
        const nextSeg = seg + 1;
        if (nextSeg >= lineSegs.length) {
          // line finished — commit it, pause, advance
          setCompleted((prev) => [...prev, lineSegs]);
          setCurrent([]);
          const nextLine = line + 1;

          if (nextLine >= TERMINAL_LINES.length) {
            // full loop done — hold, then reset
            pos.current = { line: 0, seg: 0, char: 0 };
            timer.current = setTimeout(() => {
              setCompleted([]);
              tick();
            }, LOOP_PAUSE);
            return;
          }
          pos.current = { line: nextLine, seg: 0, char: 0 };
          timer.current = setTimeout(tick, LINE_PAUSE);
          return;
        }
        pos.current = { line, seg: nextSeg, char: 0 };
      } else {
        pos.current = { line, seg, char: nextChar };
      }
      timer.current = setTimeout(tick, TYPE_SPEED);
    };

    tick();
    return () => clearTimeout(timer.current);
  }, [reduce]);

  return (
    <div
      className="my-8 max-w-[520px] overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#14141d] to-[#0e0e16] font-mono shadow-[0_24px_60px_-28px_rgba(0,0,0,0.8)]"
      aria-hidden="true"
    >
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.015] px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-[0.74rem] text-text-muted">mariarita@portfolio: ~/whoami</span>
      </div>

      {/* body */}
      <div className="min-h-[158px] px-4.5 pb-5.5 pt-4.5 text-[0.86rem] leading-[1.9]">
        {reduce ? (
          <>
            {TERMINAL_LINES.map((segs, i) => (
              <div key={i}>
                <Segments segments={segs} />
              </div>
            ))}
            <span className="ml-0.5 inline-block h-[1.05em] w-2 translate-y-[2px] bg-accent-primary align-text-bottom" />
          </>
        ) : (
          <>
            {completed.map((segs, i) => (
              <div key={i}>
                <Segments segments={segs} />
              </div>
            ))}
            <div>
              <Segments segments={current} />
              <span className="ml-0.5 inline-block h-[1.05em] w-2 translate-y-[2px] animate-blink bg-accent-primary align-text-bottom" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
