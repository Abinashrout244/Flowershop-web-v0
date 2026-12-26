import {
  createContext,
  useContext,
  useRef,
  useState,
  useCallback,
} from "react";
import { Heart } from "lucide-react";

const CartFlyContext = createContext(null);

export const useCartFly = () => useContext(CartFlyContext);

export const CartFlyProvider = ({ children }) => {
  const bagRef = useRef(null);
  const wishlistRef = useRef(null);
  const mobileWishlistRef = useRef(null);
  const [sequences, setSequences] = useState([]);
  const [bagPulse, setBagPulse] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [wishPulse, setWishPulse] = useState(false);

  const flyToCart = useCallback(({ image, sourceEl, onComplete }) => {
    const bagEl = bagRef.current;
    if (!sourceEl || !bagEl) {
      onComplete?.();
      return;
    }

    const from = sourceEl.getBoundingClientRect();
    const to = bagEl.getBoundingClientRect();
    const id = Date.now() + Math.random();

    // Product start point (clicked button)
    const startX = from.left + from.width / 2;
    const startY = from.top + from.height / 2;

    // Medium shopping bag stage position (center-bottom of viewport)
    const hubX = window.innerWidth / 2;
    const hubY = Math.min(window.innerHeight * 0.6, window.innerHeight - 180);

    // Navbar bag target
    const endX = to.left + to.width / 2;
    const endY = to.top + to.height / 2;

    setSequences((prev) => [
      ...prev,
      { id, image, startX, startY, hubX, hubY, endX, endY },
    ]);

    // Bounce navbar bag & increment Redux count when bag arrives
    setTimeout(() => {
      setBagPulse(true);
      onComplete?.();
      setTimeout(() => setBagPulse(false), 500);
    }, 1900);

    // Clean up DOM node after animation finishes
    setTimeout(() => {
      setSequences((prev) => prev.filter((s) => s.id !== id));
    }, 2250);
  }, []);

  const flyToWishlist = useCallback(({ sourceEl, onComplete }) => {
    const wishEl = [wishlistRef.current, mobileWishlistRef.current].find(
      (element) => element?.getClientRects().length,
    );
    if (!sourceEl || !wishEl) {
      onComplete?.();
      return;
    }

    const from = sourceEl.getBoundingClientRect();
    const to = wishEl.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const startX = from.left + from.width / 2;
    const startY = from.top + from.height / 2;
    const endX = to.left + to.width / 2;
    const endY = to.top + to.height / 2;
    const midX = (startX + endX) / 2;
    const midY = Math.min(startY, endY) - 90;

    setHearts((prev) => [
      ...prev,
      { id, startX, startY, midX, midY, endX, endY },
    ]);

    setTimeout(() => {
      setWishPulse(true);
      onComplete?.();
      setTimeout(() => setWishPulse(false), 450);
    }, 700);

    setTimeout(() => {
      setHearts((prev) => prev.filter((heart) => heart.id !== id));
    }, 950);
  }, []);

  return (
    <CartFlyContext.Provider
      value={{
        bagRef,
        bagPulse,
        flyToCart,
        wishlistRef,
        mobileWishlistRef,
        wishPulse,
        flyToWishlist,
      }}
    >
      {children}

      <style>{`
        /* 1. Product flies in 3D from button -> drops INTO the white shopping bag */
        @keyframes fb-drop-in-bag {
          0% {
            transform: translate3d(0, 0, 0) perspective(700px) rotateY(0deg) scale(1);
            opacity: 1;
          }
          45% {
            transform: translate3d(var(--mid-x), var(--mid-y), 110px) perspective(700px) rotateY(180deg) rotateZ(-6deg) scale(1.08);
            opacity: 1;
          }
          82% {
            transform: translate3d(var(--drop-x), calc(var(--drop-y) - 48px), 0) perspective(700px) rotateY(360deg) rotateZ(0deg) scale(0.88);
            opacity: 1;
          }
          100% {
            transform: translate3d(var(--drop-x), calc(var(--drop-y) + 18px), 0) perspective(700px) rotateY(360deg) scale(0.56);
            opacity: 0;
          }
        }

        /* 2. Realistic white shopping bag pops in -> catches product -> glides to navbar cart */
        @keyframes fb-handbag-journey {
          0% {
            transform: translate3d(-50%, -50%, 0) perspective(800px) rotateY(-14deg) scale(0.35) translateY(40px);
            opacity: 0;
          }
          16% {
            transform: translate3d(-50%, -50%, 0) perspective(800px) rotateY(4deg) scale(1.05) translateY(-4px);
            opacity: 1;
          }
          24% {
            transform: translate3d(-50%, -50%, 0) perspective(800px) rotateY(0deg) scale(1) translateY(0);
            opacity: 1;
          }
          /* Weighty catch bounce when product lands inside */
          48% {
            transform: translate3d(-50%, -50%, 0) scale(1, 1) translateY(0);
            opacity: 1;
          }
          54% {
            transform: translate3d(-50%, -50%, 0) scale(1.08, 0.9) translateY(11px);
            opacity: 1;
          }
          62% {
            transform: translate3d(-50%, -50%, 0) scale(0.97, 1.03) translateY(-5px);
            opacity: 1;
          }
          /* Glide up to navbar cart icon */
          100% {
            transform: translate3d(
              calc(-50% + var(--fly-x)),
              calc(-50% + var(--fly-y)),
              0
            ) scale(0.15);
            opacity: 0.2;
          }
        }

        /* Navbar bag pop */
        @keyframes fb-bag-pop {
          0%   { transform: scale(1) rotate(0deg); }
          30%  { transform: scale(1.34) rotate(-10deg); }
          55%  { transform: scale(0.92) rotate(6deg); }
          75%  { transform: scale(1.14) rotate(-3deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        @keyframes fb-badge-bump {
          0%   { transform: scale(1); }
          40%  { transform: scale(1.48); }
          100% { transform: scale(1); }
        }
        .fb-bag-pop    { animation: fb-bag-pop 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
        .fb-badge-bump { animation: fb-badge-bump 0.38s ease-out; }
        @keyframes fb-heart-fly {
          0% { transform: translate3d(0, 0, 0) scale(0.6); opacity: 1; }
          30% { transform: translate3d(0, -18px, 0) scale(1.35); opacity: 1; }
          60% { transform: translate3d(var(--mid-x), var(--mid-y), 0) scale(1.05); opacity: 1; }
          100% { transform: translate3d(var(--end-x), var(--end-y), 0) scale(0.45); opacity: 0.2; }
        }
        @keyframes fb-heart-burst {
          0% { transform: translate(0, 0) scale(0.3); opacity: 1; }
          100% { transform: translate(var(--bx), var(--by)) scale(1); opacity: 0; }
        }
        @keyframes fb-wish-pop {
          0% { transform: scale(1); }
          35% { transform: scale(1.38); }
          65% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        .fb-wish-pop { animation: fb-wish-pop 0.45s cubic-bezier(0.22, 1, 0.36, 1); }
      `}</style>

      {/* Animation Overlay */}
      <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
        {hearts.map((heart) => (
          <div key={heart.id}>
            {[
              { bx: -22, by: -26, size: 10 },
              { bx: 24, by: -22, size: 9 },
              { bx: -28, by: 6, size: 8 },
              { bx: 26, by: 10, size: 10 },
              { bx: 0, by: -34, size: 9 },
            ].map((particle, index) => (
              <div
                key={index}
                style={{
                  left: heart.startX - particle.size / 2,
                  top: heart.startY - particle.size / 2,
                  "--bx": `${particle.bx}px`,
                  "--by": `${particle.by}px`,
                  animation: "fb-heart-burst 0.55s ease-out forwards",
                }}
                className="fixed text-[#b04a60]"
              >
                <Heart size={particle.size} className="fill-[#b04a60]" />
              </div>
            ))}
            <div
              style={{
                left: heart.startX - 14,
                top: heart.startY - 14,
                "--mid-x": `${heart.midX - heart.startX}px`,
                "--mid-y": `${heart.midY - heart.startY}px`,
                "--end-x": `${heart.endX - heart.startX}px`,
                "--end-y": `${heart.endY - heart.startY}px`,
                animation:
                  "fb-heart-fly 0.72s cubic-bezier(0.22, 0.9, 0.32, 1) forwards",
              }}
              className="fixed flex h-7 w-7 items-center justify-center text-[#b04a60] drop-shadow-[0_6px_12px_rgba(176,74,96,0.45)]"
            >
              <Heart size={24} className="fill-[#b04a60]" />
            </div>
          </div>
        ))}
        {sequences.map((seq) => {
          const dropX = seq.hubX - seq.startX;
          const dropY = seq.hubY - seq.startY;
          const midX = dropX * 0.5;
          const midY = Math.min(0, dropY) - 130;

          return (
            <div key={seq.id}>
              {/* ── Back Layer of White Shopping Bag (behind product) ── */}
              <div
                style={{
                  left: seq.hubX,
                  top: seq.hubY,
                  "--fly-x": `${seq.endX - seq.hubX}px`,
                  "--fly-y": `${seq.endY - seq.hubY}px`,
                  animation:
                    "fb-handbag-journey 1.95s cubic-bezier(0.25, 0.85, 0.3, 1) forwards",
                }}
                className="fixed h-[176px] w-[156px] drop-shadow-[0_26px_42px_rgba(32,20,26,0.28)]"
              >
                <svg viewBox="0 0 156 176" className="h-full w-full">
                  <defs>
                    <linearGradient
                      id={`bagInside-${seq.id}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#d8d1c7" />
                      <stop offset="100%" stopColor="#9e958b" />
                    </linearGradient>
                  </defs>

                  {/* Soft floor shadow under bag */}
                  <ellipse
                    cx="78"
                    cy="168"
                    rx="58"
                    ry="6"
                    fill="rgba(40,25,30,0.22)"
                  />

                  {/* Rear rope handle */}
                  <path
                    d="M52 58 C52 16, 104 16, 104 58"
                    fill="none"
                    stroke="#c9b9a6"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />

                  {/* Bag interior back wall */}
                  <path
                    d="M22 56 L134 56 L142 156 C142 161 138 164 133 164 L23 164 C18 164 14 161 14 156 Z"
                    fill={`url(#bagInside-${seq.id})`}
                  />

                  {/* Left & right folded paper gussets */}
                  <polygon points="22,56 14,156 26,164 30,62" fill="#e5dfd6" />
                  <polygon
                    points="134,56 142,156 130,164 126,62"
                    fill="#dcd5cb"
                  />
                </svg>
              </div>

              {/* ── Flying 3D Product (drops between back & front of white bag) ── */}
              <div
                style={{
                  left: seq.startX - 38,
                  top: seq.startY - 38,
                  "--mid-x": `${midX}px`,
                  "--mid-y": `${midY}px`,
                  "--drop-x": `${dropX}px`,
                  "--drop-y": `${dropY}px`,
                  animation:
                    "fb-drop-in-bag 0.92s 0.14s cubic-bezier(0.22, 0.85, 0.3, 1) forwards",
                  transformStyle: "preserve-3d",
                }}
                className="fixed h-[76px] w-[76px] overflow-hidden rounded-2xl border-2 border-white bg-[#faf7f2] shadow-[0_16px_32px_rgba(32,20,26,0.28)]"
              >
                <img
                  src={seq.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>

              {/* ── Front Layer of White Shopping Bag (covers product as it lands inside) ── */}
              <div
                style={{
                  left: seq.hubX,
                  top: seq.hubY,
                  "--fly-x": `${seq.endX - seq.hubX}px`,
                  "--fly-y": `${seq.endY - seq.hubY}px`,
                  animation:
                    "fb-handbag-journey 1.95s cubic-bezier(0.25, 0.85, 0.3, 1) forwards",
                }}
                className="fixed h-[176px] w-[156px]"
              >
                <svg viewBox="0 0 156 176" className="h-full w-full">
                  <defs>
                    <linearGradient
                      id={`whitePaper-${seq.id}`}
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="65%" stopColor="#fcfaf7" />
                      <stop offset="100%" stopColor="#efeae2" />
                    </linearGradient>
                    <linearGradient
                      id={`cuffShade-${seq.id}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#f3eee6" />
                    </linearGradient>
                  </defs>

                  {/* Main front white paper body */}
                  <path
                    d="M24 62 L132 62 L139 158 C139 162 135 165 130 165 L26 165 C21 165 17 162 17 158 Z"
                    fill={`url(#whitePaper-${seq.id})`}
                    stroke="#e3dcd2"
                    strokeWidth="1"
                  />

                  {/* Side 3D gusset depth edges */}
                  <path d="M24 62 L17 158 L26 165 L30 62 Z" fill="#ece6dd" />
                  <path
                    d="M132 62 L139 158 L130 165 L126 62 Z"
                    fill="#e4ddd3"
                  />

                  {/* Folded top cuff of paper shopping bag */}
                  <rect
                    x="23"
                    y="61"
                    width="110"
                    height="14"
                    rx="1.5"
                    fill={`url(#cuffShade-${seq.id})`}
                    stroke="#e5ded4"
                    strokeWidth="0.8"
                  />
                  {/* Subtle shadow under folded cuff */}
                  <line
                    x1="24"
                    y1="75.5"
                    x2="132"
                    y2="75.5"
                    stroke="rgba(74,47,58,0.08)"
                    strokeWidth="1.2"
                  />

                  {/* Rose-gold eyelets where handles attach */}
                  <circle cx="52" cy="68" r="2.6" fill="#c9a87c" />
                  <circle cx="104" cy="68" r="2.6" fill="#c9a87c" />

                  {/* Front twisted cord handle */}
                  <path
                    d="M52 68 C52 24, 104 24, 104 68"
                    fill="none"
                    stroke="#e9e1d6"
                    strokeWidth="4.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M52 68 C52 24, 104 24, 104 68"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.8"
                  />

                  {/* Delicate ribbon tie & brand typography */}
                  <line
                    x1="30"
                    y1="126"
                    x2="126"
                    y2="126"
                    stroke="#b04a60"
                    strokeWidth="2.2"
                    opacity="0.85"
                  />
                  <text
                    x="78"
                    y="112"
                    textAnchor="middle"
                    fill="#4a2f3a"
                    fontSize="12.5"
                    fontFamily="Newsreader, serif"
                    fontStyle="italic"
                    letterSpacing="-0.02em"
                  >
                    Flora &amp; Bloom.
                  </text>
                  <text
                    x="78"
                    y="138"
                    textAnchor="middle"
                    fill="#4a2f3a"
                    fontSize="5.5"
                    fontFamily="Instrument Sans, sans-serif"
                    letterSpacing="0.24em"
                    opacity="0.55"
                  >
                    BOTANICAL STUDIO
                  </text>
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </CartFlyContext.Provider>
  );
};
