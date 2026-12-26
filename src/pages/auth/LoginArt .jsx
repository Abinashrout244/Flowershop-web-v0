import { useEffect, useRef } from "react";

const ROSE_URL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064049_421649b1-a9ad-4cfa-a2c7-94474fb7b47e.png&w=1100&q=85";

const PETALS_URL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064051_54b177d1-366b-41a8-ba7b-2d6ddfffe44f.png&w=1600&q=85";

const PETAL_RING = Array.from({ length: 12 }, (_, i) => ({
  angle: (i / 12) * Math.PI * 2,
  radius: 175 + (i % 3) * 32,
  y: -140 + (i % 5) * 62,
  size: 26 + (i % 3) * 10,
  cell: i % 4, // crimson & blush cells
  speed: 0.4 + (i % 3) * 0.15,
}));

export function LoginArt() {
  const stageRef = useRef(null);
  const bouquetRef = useRef(null);
  const sheenRef = useRef(null);
  const petalRefs = useRef([]);

  useEffect(() => {
    let rafId = 0;
    const rot = { x: 4, y: 0, vx: 0, vy: 0.22 };
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let time = 0;

    const tick = () => {
      time += 0.016;
      if (!dragging) {
        rot.y += 0.22 + rot.vy;
        rot.vy *= 0.92;
        rot.x += rot.vx;
        rot.vx *= 0.92;
        rot.x = Math.max(-22, Math.min(22, rot.x));
      }

      if (bouquetRef.current) {
        const floatY = Math.sin(time * 1.4) * 8;
        bouquetRef.current.style.transform = `translate3d(0, ${floatY}px, 0) rotateX(${rot.x}deg) rotateY(${rot.y}deg)`;
      }

      if (sheenRef.current) {
        const lx = 50 + Math.sin((rot.y * Math.PI) / 180) * 35;
        const ly = 40 - rot.x * 1.2;
        sheenRef.current.style.background = `radial-gradient(circle at ${lx}% ${ly}%, rgba(255,240,230,0.22), transparent 58%)`;
      }

      // Orbit real petals in 3D space around the rose bouquet
      petalRefs.current.forEach((el, i) => {
        if (!el) return;
        const p = PETAL_RING[i];
        const a = p.angle + (rot.y * Math.PI) / 180 + time * 0.25 * p.speed;
        const x = Math.sin(a) * p.radius;
        const z = Math.cos(a) * p.radius;
        const y = p.y + Math.sin(time * 1.2 + i) * 14;
        const scale = 0.65 + ((z + 240) / 480) * 0.65;
        el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateZ(${a * 40}deg) scale(${scale})`;
        el.style.opacity = z < -40 ? "0.45" : "0.95";
        el.style.zIndex = z < 0 ? "1" : "10";
      });

      rafId = requestAnimationFrame(tick);
    };

    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rot.y += dx * 0.55;
      rot.x = Math.max(-22, Math.min(22, rot.x - dy * 0.35));
      rot.vy = dx * 0.14;
      rot.vx = -dy * 0.06;
    };
    const onUp = () => {
      dragging = false;
    };

    const stage = stageRef.current;
    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      style={{ perspective: "1100px" }}
      className="relative flex h-full w-full cursor-grab items-center justify-center overflow-hidden select-none active:cursor-grabbing"
    >
      {/* Dynamic lighting sheen */}
      <div
        ref={sheenRef}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* 3D Bouquet Stage */}
      <div
        ref={bouquetRef}
        style={{ transformStyle: "preserve-3d" }}
        className="relative z-[5] flex items-center justify-center"
      >
        {/* Soft 3D drop shadow plane behind bouquet */}
        <div
          style={{ transform: "translateZ(-42px) scale(0.95)" }}
          className="pointer-events-none absolute inset-0 rounded-full bg-black/35 blur-2xl"
        />

        {/* Back layer copy for subtle thickness when rotated */}
        <img
          src={ROSE_URL}
          alt=""
          draggable="false"
          style={{ transform: "translateZ(-12px) scale(0.985)" }}
          className="pointer-events-none absolute w-[260px] max-w-[68vw] opacity-40 brightness-75 sm:w-[320px] lg:w-[360px]"
        />

        {/* Main Front Real Rose Bouquet */}
        <img
          src={ROSE_URL}
          alt="Real crochet rose bouquet"
          draggable="false"
          style={{ transform: "translateZ(12px)" }}
          className="pointer-events-none relative w-[260px] max-w-[68vw] drop-shadow-[0_28px_45px_rgba(0,0,0,0.45)] sm:w-[320px] lg:w-[360px]"
        />
      </div>

      {/* Orbiting real rose petals */}
      <div
        style={{ transformStyle: "preserve-3d" }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        {PETAL_RING.map((p, i) => (
          <div
            key={i}
            ref={(el) => (petalRefs.current[i] = el)}
            className="absolute overflow-hidden"
            style={{
              width: p.size,
              height: p.size,
              backgroundImage: `url(${PETALS_URL})`,
              backgroundSize: "400% 300%",
              backgroundPosition: `${(p.cell % 4) * 33.33}% ${Math.floor(p.cell / 4) * 50}%`,
            }}
          />
        ))}
      </div>

      <span className="pointer-events-none absolute right-5 top-5 z-20 rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/80 backdrop-blur-md">
        Drag to rotate 3D
      </span>
    </div>
  );
}
