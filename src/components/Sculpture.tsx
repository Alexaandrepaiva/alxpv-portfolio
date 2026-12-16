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
    const context = el?.getContext("2d");
    if (!el || !context) return;
    const ctx = context;
    const canvasElement = el;
    let disposed = false;
    let cleanup = () => {};
    void import("three")
      .then(({ PerspectiveCamera, Vector3 }) => {
        if (disposed) return;
        const camera = new PerspectiveCamera(45, 1, 0.1, 30);
        const point = new Vector3();
        const surface = getComputedStyle(el).backgroundColor;
        const ink = theme === "dark" ? "#eee" : "#050505";
        const rows = 76;
        const columns = 160;
        let frame = 0,
          last = 0,
          x = 0,
          y = 0,
          tx = 0,
          ty = 0;
        const reduced = matchMedia("(prefers-reduced-motion: reduce)");
        function draw() {
          const bounds = canvasElement.getBoundingClientRect();
          const distance = Math.max(
            0,
            window.scrollY -
              Math.max(0, bounds.bottom + window.scrollY - innerHeight),
          );
          const travel =
            paused || reduced.matches
              ? 0
              : Math.min(1, distance / Math.max(1, bounds.height * 0.88));
          const time = phase.current + travel * 1.6;
          camera.zoom = 1 + travel * 0.85;
          camera.updateProjectionMatrix();
          ctx.save();
          ctx.translate(300, 300 + travel * 95);
          ctx.scale(1 + travel * 0.55, 1 + travel * 0.55);
          ctx.translate(-300, -300);
          const cx = 320 + x * 65 + Math.sin(time * 0.4) * 14;
          const cy = 204 + y * 50 + Math.cos(time * 0.6) * 10;
          ctx.fillStyle = surface;
          ctx.fillRect(0, 0, 600, 600);
          ctx.fillStyle = ink;
          for (let i = 1; i < 105; i++) {
            ctx.globalAlpha = 0.32 + 0.24 * Math.sin(i + time);
            ctx.beginPath();
            ctx.arc(
              300 + Math.sin(i * 39) * 265,
              40 + ((i * 173) % 290),
              i % 4 === 0 ? 1.4 : 0.75,
              0,
              Math.PI * 2,
            );
            ctx.fill();
          }
          ctx.globalAlpha = 1;
          const glow = ctx.createRadialGradient(cx, cy, 99, cx, cy, 202);
          glow.addColorStop(0, theme === "dark" ? "#ffffff55" : "#00000022");
          glow.addColorStop(1, "transparent");
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, 600, 600);
          // Two offset discs leave a crescent along the moving limb.
          for (const offset of [0, 1]) {
            ctx.beginPath();
            ctx.arc(
              cx + offset * (22 + 10 * Math.sin(time)),
              cy + offset * 15,
              104 - offset * 4,
              0,
              Math.PI * 2,
            );
            ctx.fillStyle = offset ? surface : ink;
            ctx.fill();
          }
          ctx.restore();
          ctx.fillStyle = surface;
          camera.position.set(
            x + travel * 0.3,
            1.45 + y * 0.4,
            5 - travel * 0.65,
          );
          camera.lookAt(0, 1 + travel * 0.45, 0);
          camera.updateMatrixWorld();
          ctx.strokeStyle = ink;
          // Draw from the horizon forward so each ridge masks the one behind it.
          for (let i = 0; i < rows; i++) {
            const depth = i / (rows - 1);
            const z = -4 + depth * 6.6;
            ctx.beginPath();
            for (let j = 0; j <= columns; j++) {
              const u = j / columns - 0.5;
              const px = u * (5 - z) * 0.84;
              const wave =
                0.32 * Math.sin(px * 2.3 + z * 1.4 + time) +
                0.13 * Math.sin(px * 4 - z * 2.2 - time * 0.7) +
                0.5 * Math.cos(px * 1.3 - z * 0.8 + time * 0.4);
              const height = 0.65 + wave * 0.75 - depth * 0.45;
              point.set(px, height, z).project(camera);
              ctx.lineTo(300 + 300 * point.x, 300 - 300 * point.y);
            }
            ctx.lineWidth = 0.55 + depth * 0.82;
            ctx.lineTo(650, 750);
            ctx.lineTo(-50, 750);
            ctx.fill();
            ctx.stroke();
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
        let visible = true;
        function sync() {
          cancelAnimationFrame(frame);
          draw();
          if (visible && !paused && !reduced.matches && !document.hidden)
            frame = requestAnimationFrame(tick);
        }
        function move(e: PointerEvent) {
          if (e.pointerType === "mouse") {
            tx = (e.clientX / innerWidth - 0.5) * 0.6;
            ty = (e.clientY / innerHeight - 0.5) * 0.5;
          }
        }
        const visibility = new IntersectionObserver(([entry]) => {
          visible = !!entry?.isIntersecting;
          sync();
        });
        visibility.observe(el);
        const size = new ResizeObserver(() => {
          el.width = el.height = Math.min(
            1200,
            Math.ceil(el.clientWidth * devicePixelRatio),
          );
          ctx.scale(el.width / 600, el.width / 600);
          sync();
        });
        size.observe(el);
        sync();
        setReady(true);
        window.addEventListener("pointermove", move);
        document.addEventListener("visibilitychange", sync);
        reduced.addEventListener("change", sync);
        cleanup = () => {
          visibility.disconnect();
          size.disconnect();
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
      <canvas
        ref={canvas}
        aria-hidden
        className="relative size-full bg-background [mask-image:radial-gradient(ellipse,black_48%,transparent_72%)]"
      />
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
