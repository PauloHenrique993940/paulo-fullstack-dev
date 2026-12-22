import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1800);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else window.setTimeout(() => setDone(true), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!done && (
        <motion.div
          className="preloader"
          role="status"
          aria-label="Carregando portfólio"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="preloader-art" aria-hidden="true">
            <span className="preloader-loop" />
            <span className="preloader-shape" />
            <span className="preloader-spark">✳</span>
            <span className="preloader-sticker">IDEIA ↗ INTERFACE</span>
          </div>
          <div className="preloader-content">
            <motion.span
              className="preloader-mark"
              aria-hidden="true"
              initial={{ scale: 0, rotate: -18 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              PH
            </motion.span>
            <motion.h1
              className="preloader-name"
              aria-hidden="true"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              Paulo Henrique
            </motion.h1>
            <motion.p
              className="preloader-role"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.35 }}
            >
              UI/UX DESIGN <b>×</b> FRONT-END <b>×</b> FULL STACK
            </motion.p>
            <div
              className="preloader-track"
              role="progressbar"
              aria-label="Carregamento do portfólio"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={count}
            >
              <div style={{ transform: `scaleX(${count / 100})` }} />
            </div>
          </div>
          <div className="preloader-foot" aria-hidden="true">
            <span>DESIGN · CÓDIGO · EXPERIÊNCIA</span>
            <span>PORTFÓLIO {new Date().getFullYear()}</span>
            <span className="preloader-count">{String(count).padStart(3, "0")}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
