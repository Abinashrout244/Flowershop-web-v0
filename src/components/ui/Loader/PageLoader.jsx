import { useEffect, useState } from "react";

/* ─────────────────────────────────────────────────────────────────
   Reusable Shimmer skeleton block
   ───────────────────────────────────────────────────────────────── */
const Shimmer = ({ className = "" }) => (
  <div
    className={`relative overflow-hidden bg-stone-200/80 rounded ${className}`}
  >
    {/* Travelling highlight */}
    <span
      className="absolute inset-0 -translate-x-full animate-shimmer
                 bg-gradient-to-r from-transparent via-white/60 to-transparent"
    />
  </div>
);

/* ─────────────────────────────────────────────────────────────────
   Navbar skeleton
   ───────────────────────────────────────────────────────────────── */
const NavbarSkeleton = () => (
  <div className="w-full px-6 md:px-16 py-4 flex items-center justify-between border-b border-stone-200/60">
    {/* Logo area */}
    <div className="flex items-center gap-3">
      <Shimmer className="w-8 h-8 rounded-full" />
      <Shimmer className="w-28 h-5" />
    </div>
    {/* Nav links – hide on mobile */}
    <div className="hidden md:flex gap-6">
      {[64, 52, 72, 56, 68].map((w, i) => (
        <Shimmer key={i} className="h-4" style={{ width: w }} />
      ))}
    </div>
    {/* Icon group */}
    <div className="flex gap-3">
      {[1, 2, 3].map((i) => (
        <Shimmer key={i} className="w-8 h-8 rounded-full" />
      ))}
    </div>
  </div>
);

/* ─────────────────────────────────────────────────────────────────
   Hero skeleton
   ───────────────────────────────────────────────────────────────── */
const HeroSkeleton = ({ visible }) => (
  <div
    className={`w-full h-[55vh] md:h-[70vh] relative overflow-hidden
                transition-all duration-700 ease-out
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
  >
    <Shimmer className="absolute inset-0 rounded-none" />
    {/* Overlay text block */}
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6">
      <Shimmer className="w-16 h-4 rounded-full" />
      <Shimmer className="w-72 md:w-[480px] h-10 md:h-14" />
      <Shimmer className="w-48 md:w-72 h-5" />
      <Shimmer className="w-56 md:w-80 h-5" />
      <div className="flex gap-4 mt-3">
        <Shimmer className="w-36 h-12 rounded-full" />
        <Shimmer className="w-36 h-12 rounded-full" />
      </div>
    </div>
  </div>
);

/* ─────────────────────────────────────────────────────────────────
   Category strip skeleton
   ───────────────────────────────────────────────────────────────── */
const CategorySkeleton = ({ visible }) => (
  <div
    className={`px-6 md:px-16 py-10 flex gap-4 overflow-hidden
                transition-all duration-700 delay-100 ease-out
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
  >
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <div key={i} className="flex flex-col items-center gap-3 flex-shrink-0">
        <Shimmer className="w-20 h-20 rounded-full" />
        <Shimmer className="w-16 h-3 rounded-full" />
      </div>
    ))}
  </div>
);

/* ─────────────────────────────────────────────────────────────────
   Section header skeleton
   ───────────────────────────────────────────────────────────────── */
const SectionHeader = () => (
  <div className="flex flex-col items-center gap-3 mb-8">
    <Shimmer className="w-20 h-3 rounded-full" />
    <Shimmer className="w-48 md:w-64 h-7" />
    <Shimmer className="w-72 md:w-96 h-4" />
  </div>
);

/* ─────────────────────────────────────────────────────────────────
   Product card skeleton
   ───────────────────────────────────────────────────────────────── */
const ProductCardSkeleton = () => (
  <div className="flex flex-col gap-3">
    <Shimmer className="w-full aspect-[3/4] rounded-2xl" />
    <Shimmer className="w-3/4 h-4" />
    <Shimmer className="w-1/2 h-3" />
    <div className="flex items-center justify-between mt-1">
      <Shimmer className="w-16 h-5" />
      <Shimmer className="w-8 h-8 rounded-full" />
    </div>
  </div>
);

/* ─────────────────────────────────────────────────────────────────
   Product cards grid skeleton
   ───────────────────────────────────────────────────────────────── */
const ProductsSkeleton = ({ visible }) => (
  <section
    className={`px-6 md:px-16 py-12
                transition-all duration-700 delay-200 ease-out
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
  >
    <SectionHeader />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
      {[1, 2, 3, 4].map((i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  </section>
);

/* ─────────────────────────────────────────────────────────────────
   Banner skeleton (full-width promo)
   ───────────────────────────────────────────────────────────────── */
const BannerSkeleton = ({ visible }) => (
  <div
    className={`mx-6 md:mx-16 rounded-3xl overflow-hidden
                transition-all duration-700 delay-300 ease-out
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
  >
    <div className="relative h-52 md:h-72">
      <Shimmer className="absolute inset-0 rounded-none" />
      <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20 gap-4">
        <Shimmer className="w-14 h-3 rounded-full" />
        <Shimmer className="w-56 md:w-80 h-8" />
        <Shimmer className="w-40 md:w-56 h-4" />
        <Shimmer className="w-32 h-10 rounded-full mt-2" />
      </div>
    </div>
  </div>
);

/* ─────────────────────────────────────────────────────────────────
   Testimonials row skeleton
   ───────────────────────────────────────────────────────────────── */
const TestimonialsSkeleton = ({ visible }) => (
  <section
    className={`px-6 md:px-16 py-12
                transition-all duration-700 delay-[400ms] ease-out
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
  >
    <SectionHeader />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex flex-col gap-3 p-5 border border-stone-200 rounded-2xl"
        >
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Shimmer key={s} className="w-4 h-4 rounded" />
            ))}
          </div>
          <Shimmer className="w-full h-4" />
          <Shimmer className="w-5/6 h-4" />
          <Shimmer className="w-3/4 h-4" />
          <div className="flex items-center gap-3 mt-2">
            <Shimmer className="w-10 h-10 rounded-full" />
            <div className="flex flex-col gap-1.5">
              <Shimmer className="w-24 h-3" />
              <Shimmer className="w-16 h-2.5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

/* ─────────────────────────────────────────────────────────────────
   Animated loading dots
   ───────────────────────────────────────────────────────────────── */
// const LoadingDots = () => (
//   <span className="inline-flex gap-[3px] ml-0.5 mb-0.5 align-bottom">
//     {[0, 1, 2].map((i) => (
//       <span
//         key={i}
//         className="inline-block w-[5px] h-[5px] rounded-full bg-gold-500 animate-bounce"
//         style={{ animationDelay: `${i * 0.18}s`, animationDuration: "0.9s" }}
//       />
//     ))}
//   </span>
// );

/* ─────────────────────────────────────────────────────────────────
   Progress bar
   ───────────────────────────────────────────────────────────────── */
// const ProgressBar = ({ progress }) => (
//   <div className="fixed top-0 left-0 right-0 z-[9999] h-[3px] bg-stone-200/60">
//     <div
//       className="h-full bg-gradient-to-r from-gold-400 via-gold-500 to-amber-400
//                  transition-all duration-300 ease-out relative overflow-hidden"
//       style={{ width: `${progress}%` }}
//     >
//       {/* Glint on progress bar */}
//       <span
//         className="absolute inset-0 animate-shimmer
//                    bg-gradient-to-r from-transparent via-white/70 to-transparent"
//       />
//     </div>
//   </div>
// );

/* ─────────────────────────────────────────────────────────────────
   Main PageLoader
   ───────────────────────────────────────────────────────────────── */

/* ─── Inject fonts & shimmer keyframes once ─────────────────── */
const injectLoaderStyles = () => {
  if (document.getElementById("fb-loader-styles")) return;
  const st = document.createElement("style");
  st.id = "fb-loader-styles";
  st.textContent = `
    @font-face{font-family:Newsreader;src:url(https://fonts.gstatic.com/s/newsreader/v26/cY9AfjOCX1hbuyalUrK4397yjA.woff2) format("woff2");font-weight:300 600;font-style:normal;font-display:block}
    @font-face{font-family:Newsreader;src:url(https://fonts.gstatic.com/s/newsreader/v26/cY9CfjOCX1hbuyalUrK439vCjohC.woff2) format("woff2");font-weight:300 600;font-style:italic;font-display:block}
    @font-face{font-family:"Instrument Sans";src:url(https://fonts.gstatic.com/s/instrumentsans/v4/pxiTypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr0SZe1Q.woff2) format("woff2");font-weight:400 700;font-display:block}

    @keyframes fb-shimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
    @keyframes fb-pulse-dot {
      0%, 100% { opacity: 0.25; transform: translateY(0); }
      50% { opacity: 1; transform: translateY(-2px); }
    }
    @keyframes fb-fade-up {
      from { opacity: 0; transform: translate(-50%, 14px); }
      to { opacity: 1; transform: translate(-50%, 0); }
    }
    .fb-shimmer {
      position: relative;
      overflow: hidden;
      background: rgba(74, 47, 58, 0.08);
    }
    .fb-shimmer::after {
      content: "";
      position: absolute;
      inset: 0;
      transform: translateX(-100%);
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(255, 243, 230, 0.65) 50%,
        transparent 100%
      );
      animation: fb-shimmer 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
    .fb-dot {
      display: inline-block;
      width: 3px;
      height: 3px;
      border-radius: 9999px;
      background: currentColor;
      animation: fb-pulse-dot 1.2s ease-in-out infinite;
    }
    .fb-dot:nth-child(2) { animation-delay: 0.18s; }
    .fb-dot:nth-child(3) { animation-delay: 0.36s; }
    .fb-status-pill {
      animation: fb-fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @media (prefers-reduced-motion: reduce) {
      .fb-shimmer::after,
      .fb-dot { animation: none; }
    }
  `;
  document.head.appendChild(st);
};

/* ─── Reusable Shimmer Block ─────────────────────────────────── */
// const Shimmer = ({ className = "", style }) => (
//   <div className={`fb-shimmer ${className}`} style={style} />
// );

/* ─── Top Hairline Progress Bar ──────────────────────────────── */
const ProgressBar = ({ progress }) => (
  <div className="fixed inset-x-0 top-0 z-[9999] h-[2px] bg-[#4a2f3a]/10">
    <div
      className="h-full bg-[#b04a60] transition-[width] duration-300 ease-out"
      style={{ width: `${progress}%` }}
    />
  </div>
);

/* ─── Animated Loading Dots ──────────────────────────────────── */
const LoadingDots = () => (
  <span
    className="ml-0.5 inline-flex items-center gap-[3px]"
    aria-hidden="true"
  >
    <span className="fb-dot" />
    <span className="fb-dot" />
    <span className="fb-dot" />
  </span>
);

/* ─── Main Responsive PageLoader ─────────────────────────────── */
const PageLoader = () => {
  const [progress, setProgress] = useState(10);
  const [phase, setPhase] = useState(0); // 0 = navbar, 1 = hero, 2 = rest

  useEffect(() => {
    injectLoaderStyles();

    const steps = [
      { target: 35, delay: 120 },
      { target: 60, delay: 280 },
      { target: 78, delay: 480 },
      { target: 90, delay: 680 },
      { target: 97, delay: 900 },
    ];
    const timers = steps.map(({ target, delay }) =>
      setTimeout(() => setProgress(target), delay),
    );
    const t1 = setTimeout(() => setPhase(1), 60);
    const t2 = setTimeout(() => setPhase(2), 240);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <>
      <ProgressBar progress={progress} />

      <div
        role="status"
        aria-live="polite"
        aria-label="Loading Flora and Bloom"
        className="fixed inset-0 z-[9990] flex flex-col overflow-y-auto overflow-x-hidden bg-[#f3e6cf] text-[#4a2f3a]"
        style={{
          fontFamily: '"Instrument Sans", sans-serif',
          WebkitFontSmoothing: "antialiased",
        }}
      >
        {/* ── 1. Navbar Skeleton ──────────────────────────────── */}
        <header className="flex h-[68px] w-full shrink-0 items-center justify-between border-b border-[#4a2f3a]/10 px-5 md:h-[76px] md:px-12">
          <span
            style={{
              fontFamily: "Newsreader, serif",
              letterSpacing: "-0.02em",
            }}
            className="text-[24px] font-medium leading-none text-[#4a2f3a] md:text-[30px]"
          >
            Flora &amp; Bloom.
          </span>

          <div className="hidden items-center gap-8 lg:flex">
            {[56, 48, 42, 68, 44].map((w, i) => (
              <Shimmer
                key={i}
                className="h-3 rounded-full"
                style={{ width: `${w}px` }}
              />
            ))}
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <Shimmer className="hidden h-5 w-5 rounded-full md:block" />
            <Shimmer className="hidden h-5 w-5 rounded-full md:block" />
            <Shimmer className="h-6 w-5 rounded-md" />
          </div>
        </header>

        {/* ── 2. Hero Skeleton (matches full-screen Hero) ─────── */}
        <section
          className={`relative mx-auto flex min-h-[calc(100svh-68px)] w-full max-w-[1440px] flex-col justify-between px-5 py-8 transition-all duration-700 ease-out md:min-h-[calc(100svh-76px)] md:px-12 md:py-12 ${
            phase >= 1 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          {/* Giant pale flower word placeholder behind bouquet */}
          <div className="pointer-events-none absolute inset-x-0 top-[8%] flex justify-center overflow-hidden md:top-[10%]">
            <Shimmer className="h-[clamp(56px,12vw,150px)] w-[72%] max-w-[820px] rounded-full opacity-40" />
          </div>

          {/* Center bouquet silhouette */}
          <div className="relative z-10 mx-auto my-auto flex w-full max-w-[300px] items-center justify-center sm:max-w-[360px] md:max-w-[420px]">
            <Shimmer className="aspect-[4/5] w-full rounded-[999px] opacity-60" />
          </div>

          {/* Bottom editorial copy + right composition block */}
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2.5 md:gap-3.5">
              <Shimmer className="h-2.5 w-36 rounded-full md:w-44" />
              <div className="flex flex-col gap-2">
                <Shimmer className="h-8 w-44 rounded-lg sm:h-10 sm:w-56 md:h-12 md:w-64" />
                <Shimmer className="h-8 w-52 rounded-lg sm:h-10 sm:w-64 md:h-12 md:w-72" />
                <Shimmer className="h-9 w-36 rounded-lg sm:h-11 sm:w-44 md:h-14 md:w-48" />
              </div>
              <Shimmer className="mt-1 h-3 w-56 rounded-full md:w-64" />
              <Shimmer className="mt-2 h-3.5 w-36 rounded-full" />
            </div>

            <div className="hidden flex-col items-end gap-2 md:flex">
              <Shimmer className="h-2.5 w-24 rounded-full" />
              <Shimmer className="h-4 w-44 rounded-full" />
            </div>
          </div>

          {/* Bottom counter / arrows / scroll hint */}
          <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[#4a2f3a]/10 pt-4 md:mt-8">
            <Shimmer className="h-3.5 w-14 rounded-full" />
            <div className="flex items-center gap-3">
              <Shimmer className="h-7 w-7 rounded-full" />
              <Shimmer className="h-7 w-7 rounded-full" />
            </div>
            <Shimmer className="h-2.5 w-28 rounded-full" />
          </div>
        </section>

        {/* ── 3. Below-the-fold Category & Grid Skeleton ──────── */}
        <section
          className={`mx-auto w-full max-w-7xl px-4 py-10 transition-all duration-700 ease-out md:px-8 md:py-14 ${
            phase >= 2 ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {/* Category pills */}
          <div className="mb-8 flex gap-2 overflow-hidden" aria-hidden="true">
            {[84, 96, 78, 108, 86, 92, 74].map((w, i) => (
              <Shimmer
                key={i}
                className="h-8 shrink-0 rounded-full"
                style={{ width: `${w}px` }}
              />
            ))}
          </div>

          {/* Responsive product grid matching ShopPage */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {[1, 2, 3, 4].map((card) => (
              <div key={card} className="flex flex-col gap-2.5">
                <Shimmer className="aspect-square w-full rounded-[18px]" />
                <Shimmer className="h-2 w-16 rounded-full" />
                <Shimmer className="h-4 w-4/5 rounded-md" />
                <div className="mt-1 flex items-center justify-between pt-2 border-t border-[#4a2f3a]/10">
                  <Shimmer className="h-4 w-14 rounded-md" />
                  <Shimmer className="h-7 w-16 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 4. Floating Editorial Status Pill ───────────────── */}
        <div
          className="fb-status-pill fixed bottom-5 left-1/2 z-[9995] flex items-center gap-2.5 rounded-full
            border border-[#4a2f3a]/12 bg-[#fff3e6]/90 px-4 py-2 text-[11px] font-medium uppercase
            tracking-[0.18em] text-[#4a2f3a] shadow-[0_12px_32px_-12px_rgba(74,47,58,0.28)] backdrop-blur-md md:bottom-6 md:px-5 md:py-2.5"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b04a60] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b04a60]" />
          </span>
          <span className="whitespace-nowrap">
            Gathering blooms
            <LoadingDots />
          </span>
        </div>
      </div>
    </>
  );
};

export default PageLoader;
