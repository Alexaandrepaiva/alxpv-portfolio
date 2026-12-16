"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTheme } from "~/contexts/ThemeContext";
import { useLanguage } from "~/contexts/LanguageContext";

export function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const { translations: t } = useLanguage();
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const phase = useRef(0);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let disposed = false;
    let cleanup = () => {};
    void import("three")
      .then(({ TorusKnotGeometry, Vector3, Euler }) => {
        if (disposed) return;
        // Paint cross sections back to front so the near loops hide the far ones.
        const count = 192,
          sides = 48;
        const geometry = new TorusKnotGeometry(1, 0.36, count, sides, 2, 3);
        const rings = Array.from({ length: count }, (_, i) => ({
          points: Array.from({ length: sides }, (_, j) =>
            new Vector3().fromBufferAttribute(
              geometry.attributes.position!,
              i * (sides + 1) + j,
            ),
          ),
          path: new Path2D(),
          depth: 0,
        }));
        geometry.dispose();
        const v = new Vector3(),
          rotation = new Euler();
        let frame = 0,
          last = 0,
          x = 0,
          y = 0,
          tx = 0,
          ty = 0;
        const reduced = matchMedia("(prefers-reduced-motion: reduce)");
        function draw() {
          const time = phase.current;
          rotation.set(
            0.32 + 0.18 * Math.sin(time) + y,
            0.3 * Math.cos(time) + x,
            0.35 + time * 0.32,
          );
          for (const ring of rings) {
            const path = new Path2D();
            let z = 0;
            for (const point of ring.points) {
              v.copy(point).applyEuler(rotation);
              path.lineTo(300 + v.x * 149, 300 + v.y * 149);
              z += v.z;
            }
            path.closePath();
            ring.path = path;
            ring.depth = z / sides;
          }
          ctx!.clearRect(0, 0, 600, 600);
          ctx!.fillStyle = theme === "dark" ? "#181a16" : "#f6f5ef";
          ctx!.lineWidth = 1.45;
          for (const ring of rings.sort((a, b) => a.depth - b.depth)) {
            ctx!.fill(ring.path);
            ctx!.strokeStyle =
              theme === "dark"
                ? `rgba(208,220,169,${0.65 + ring.depth * 0.25})`
                : `rgba(55,69,31,${0.72 + ring.depth * 0.22})`;
            ctx!.stroke(ring.path);
          }
        }
        function tick(now: number) {
          if (now - last >= 32) {
            phase.current += Math.min(now - last, 60) * 0.00033;
            last = now;
            x += (tx - x) * 0.08;
            y += (ty - y) * 0.08;
            draw();
          }
          frame = requestAnimationFrame(tick);
        }
        function sync() {
          cancelAnimationFrame(frame);
          draw();
          if (!paused && !reduced.matches && !document.hidden)
            frame = requestAnimationFrame(tick);
        }
        function move(e: PointerEvent) {
          if (e.pointerType === "mouse") {
            tx = (e.clientX / innerWidth - 0.5) * 0.6;
            ty = (e.clientY / innerHeight - 0.5) * 0.5;
          }
        }
        el.width = el.height = Math.min(
          1200,
          Math.ceil(el.clientWidth * devicePixelRatio),
        );
        ctx.scale(el.width / 600, el.width / 600);
        sync();
        setReady(true);
        window.addEventListener("pointermove", move);
        document.addEventListener("visibilitychange", sync);
        reduced.addEventListener("change", sync);
        cleanup = () => {
          cancelAnimationFrame(frame);
          window.removeEventListener("pointermove", move);
          document.removeEventListener("visibilitychange", sync);
          reduced.removeEventListener("change", sync);
        };
      })
      .catch(() => setReady(false));
    return () => {
      disposed = true;
      cleanup();
    };
  }, [theme, paused]);
  return (
    <figure className="relative mx-auto aspect-square w-full max-w-[22rem] md:max-w-none">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle,currentColor_0.7px,transparent_1px)] bg-[size:19px_19px] opacity-15"
      />
      <canvas ref={canvas} aria-hidden className="relative size-full" />
      {!ready && (
        <div
          aria-hidden
          className="absolute inset-[20%] rounded-full border-[24px] border-double border-[var(--ink)]"
        />
      )}
      <figcaption className="caption absolute bottom-2 left-0">
        FIG. 01 / T(2,3)
      </figcaption>
      {ready && (
        <button
          aria-label={paused ? t.hero.play : t.hero.pause}
          onClick={() => setPaused(!paused)}
          className="absolute bottom-0 right-0 grid size-11 place-items-center rounded-full border bg-background hover:bg-muted motion-reduce:hidden"
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      )}
    </figure>
  );
}
