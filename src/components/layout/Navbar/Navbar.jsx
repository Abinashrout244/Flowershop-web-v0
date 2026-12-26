import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Search, Heart, User, Menu, X, Sun, Moon, LogIn } from "lucide-react";
import { selectCartCount } from "../../../features/cart/cartSlice";
import { selectWishlistCount } from "../../../features/user/wishlistSlice";
import { useProductsController } from "../../../controllers/useProductsController";
import Loader from "../../ui/Loader/Loader";
import { useTheme } from "../../../contexts/useTheme";
import MobileBottomNav from "./MobileBottomNav";
import { useCartFly } from "../../../contexts/CartFlyContext";

/* ─── Nav links ─── */
const shopNavLinks = [
  { label: "Flowers", href: "/flowers" },
  { label: "Plants", href: "/plants" },
  { label: "Gifts", href: "/gifts" },
  { label: "Weddings", href: "/weddings" },
  { label: "Shop", href: "/shop" },
];

/* ─── Shared fonts + mobile menu keyframes ─── */
const injectNavFonts = () => {
  if (document.getElementById("lw-nav-fonts")) return;
  const st = document.createElement("style");
  st.id = "lw-nav-fonts";
  st.textContent = `
    @font-face{font-family:Newsreader;src:url(https://fonts.gstatic.com/s/newsreader/v26/cY9AfjOCX1hbuyalUrK4397yjA.woff2) format("woff2");font-weight:300 600;font-style:normal;font-display:block}
    @font-face{font-family:"Instrument Sans";src:url(https://fonts.gstatic.com/s/instrumentsans/v4/pxiTypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr0SZe1Q.woff2) format("woff2");font-weight:400 700;font-display:block}

    @keyframes fb-menu-curtain {
      from {
        opacity: 0;
        transform: translateY(-18px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes fb-menu-item-in {
      from {
        opacity: 0;
        transform: translateY(22px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .fb-menu-curtain {
      animation: fb-menu-curtain 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .fb-menu-item {
      opacity: 0;
      animation: fb-menu-item-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
  `;
  document.head.appendChild(st);
};

/* ════════════════════════════════════════════════════════════
   NAVBAR (Single unified bar)
   ════════════════════════════════════════════════════════════ */
const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector(selectWishlistCount);
  const { isDark, toggleTheme } = useTheme();
  const { products, loading: productsLoading } = useProductsController();
  const { bagRef, bagPulse, wishlistRef, wishPulse } = useCartFly() || {};

  const isHome = location.pathname === "/";

  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSugg, setShowSugg] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user] = useState(true);

  const desktopSearchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    injectNavFonts();
  }, []);

  /* ── Lock body scroll while full-page mobile menu is open ── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /* ── Scroll listener ── */
  useEffect(() => {
    const onScroll = () =>
      setScrolled(window.scrollY > window.innerHeight * 0.85);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  /* ── Live search ── */
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      setShowSugg(false);
      return;
    }
    const normalizedQuery = query.toLowerCase();
    setSuggestions(
      products
        .filter(
          (product) =>
            product.name.toLowerCase().includes(normalizedQuery) ||
            product.category.toLowerCase().includes(normalizedQuery) ||
            (product.occasions ?? []).some((occasion) =>
              occasion.toLowerCase().includes(normalizedQuery),
            ),
        )
        .slice(0, 6),
    );
    setShowSugg(true);
  }, [query, products]);

  /* ── Close dropdown / search on outside click ── */
  useEffect(() => {
    const handler = (e) => {
      if (
        !desktopSearchRef.current?.contains(e.target) &&
        !mobileSearchRef.current?.contains(e.target)
      ) {
        setShowSugg(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ── Close menu on route change ── */
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const handleSearch = (e) => {
    e?.preventDefault();
    if (query.trim()) {
      navigate(`/flowers?search=${encodeURIComponent(query)}`);
      setQuery("");
      setShowSugg(false);
      setSearchOpen(false);
    }
  };

  const handleSuggClick = () => {
    setQuery("");
    setShowSugg(false);
    setMenuOpen(false);
    setSearchOpen(false);
  };

  // Transparent light text on top of home hero; frosted cream & plum when scrolled or on other routes
  const solid = scrolled || !isHome;
  const inkColor = solid ? "#4a2f3a" : "#fff3e6";
  const subtleBg = solid
    ? "bg-[#f3e6cf]/85 backdrop-blur-md border-b border-[#4a2f3a]/10"
    : "bg-transparent";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${subtleBg}`}
        style={{
          color: inkColor,
          fontFamily: '"Instrument Sans", sans-serif',
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <div className="flex items-center justify-between px-5 md:px-12 h-[68px] md:h-[76px]">
          {/* Brand Wordmark (Newsreader 500) */}
          <Link
            to="/"
            className="flex items-baseline gap-1.5 leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current rounded"
            style={{
              fontFamily: "Newsreader, serif",
              fontWeight: 500,
              letterSpacing: "-0.02em",
            }}
          >
            <span className="text-[26px] md:text-[32px]">
              Flora &amp; Bloom.
            </span>
          </Link>

          {/* Right group: Links + Search + Icons */}
          <div className="flex items-center gap-5 md:gap-10">
            {/* Desktop nav links */}
            <nav className="hidden lg:flex items-center gap-8 xl:gap-11">
              {shopNavLinks.map(({ label, href }) => {
                const active = location.pathname === href;
                return (
                  <Link
                    key={label}
                    to={href}
                    className={`text-[15px] font-[450] tracking-[-0.005em] leading-none transition-opacity duration-200 ${
                      active
                        ? "opacity-100 underline underline-offset-4"
                        : "opacity-85 hover:opacity-100"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            {/* Expandable Search (Desktop) */}
            <div
              className="hidden md:flex items-center relative"
              ref={desktopSearchRef}
            >
              {searchOpen ? (
                <form
                  onSubmit={handleSearch}
                  className="relative flex items-center"
                >
                  <Search
                    size={15}
                    strokeWidth={1.6}
                    className="absolute left-3 pointer-events-none opacity-65"
                  />
                  <input
                    ref={searchInputRef}
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => suggestions.length > 0 && setShowSugg(true)}
                    type="text"
                    placeholder="Search bouquets…"
                    className={`pl-9 pr-3 py-1.5 w-48 text-[13px] rounded-full border bg-transparent transition-all focus:outline-none ${
                      solid
                        ? "border-[#4a2f3a]/25 text-[#4a2f3a] placeholder:text-[#4a2f3a]/45 focus:border-[#4a2f3a]"
                        : "border-[#fff3e6]/35 text-[#fff3e6] placeholder:text-[#fff3e6]/55 focus:border-[#fff3e6]"
                    }`}
                  />
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search"
                  className="p-1 opacity-85 hover:opacity-100 transition-opacity"
                >
                  <Search
                    size={19}
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </button>
              )}

              {showSugg && (productsLoading || suggestions.length > 0) && (
                <SearchDropdown
                  suggestions={suggestions}
                  loading={productsLoading}
                  query={query}
                  onSelect={handleSuggClick}
                  onViewAll={handleSearch}
                  compact
                />
              )}
            </div>

            {/* Action Icons (1.6 stroke, round caps & joins) */}
            {user ? (
              <div className="flex items-center gap-4 md:gap-5">
                <button
                  onClick={toggleTheme}
                  aria-label={
                    isDark ? "Switch to Light theme" : "Switch to Dark theme"
                  }
                  className="hidden md:flex p-1 opacity-85 hover:opacity-100 transition-opacity"
                >
                  {isDark ? (
                    <Sun
                      size={18}
                      strokeWidth={1.6}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <Moon
                      size={18}
                      strokeWidth={1.6}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </button>

                <Link
                  ref={wishlistRef}
                  to="/wishlist"
                  aria-label="Wishlist"
                  className={`relative hidden md:flex p-1 opacity-85 hover:opacity-100 transition-opacity ${
                    wishPulse ? "fb-wish-pop" : ""
                  }`}
                >
                  <Heart
                    size={19}
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {wishlistCount > 0 && (
                    <span
                      key={wishlistCount}
                      className="fb-badge-bump absolute -top-0.5 -right-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full px-1 text-[8px] font-semibold"
                      style={{
                        background: solid ? "#4a2f3a" : "#fff3e6",
                        color: solid ? "#fff3e6" : "#4a2f3a",
                      }}
                    >
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                <Link
                  to="/profile"
                  aria-label="Profile"
                  className="hidden md:flex p-1 opacity-85 hover:opacity-100 transition-opacity"
                >
                  <User
                    size={19}
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Link>

                {/* Signature thin outlined Shopping Bag */}
                <Link
                  ref={bagRef}
                  to="/cart"
                  aria-label="Bag"
                  className={`relative p-1 opacity-90 hover:opacity-100 transition-opacity ${
                    bagPulse ? "fb-bag-pop" : ""
                  }`}
                >
                  <svg
                    viewBox="0 0 28 34"
                    className="w-[22px] h-[26px] md:w-[24px] md:h-[28px] fill-none stroke-current"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4.5 11h19l2.2 18.2a2.4 2.4 0 0 1-2.4 2.8H4.7a2.4 2.4 0 0 1-2.4-2.8zM8.5 14V7.8a5.5 5.5 0 0 1 11 0V14" />
                  </svg>
                  {cartCount > 0 && (
                    <span
                      key={cartCount}
                      className="fb-badge-bump absolute top-0 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-semibold"
                      style={{
                        background: solid ? "#4a2f3a" : "#fff3e6",
                        color: solid ? "#fff3e6" : "#4a2f3a",
                      }}
                    >
                      {cartCount}
                    </span>
                  )}
                </Link>

                <button
                  className="lg:hidden p-1 opacity-90 hover:opacity-100 transition-opacity"
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-label="Toggle menu"
                >
                  {menuOpen ? (
                    <X size={21} strokeWidth={1.6} />
                  ) : (
                    <Menu size={21} strokeWidth={1.6} />
                  )}
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.06em] uppercase opacity-90 hover:opacity-100"
              >
                <LogIn size={16} strokeWidth={1.6} />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* ── Full-Page Animated Mobile Menu ── */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fb-menu-curtain fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto px-6 pb-8 pt-6 lg:hidden"
          style={{
            background: solid
              ? "rgba(243, 230, 207, 0.98)"
              : "rgba(42, 25, 33, 0.97)",
            color: solid ? "#4a2f3a" : "#fff3e6",
            fontFamily: '"Instrument Sans", sans-serif',
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Top Bar: Wordmark + Close */}
          <div className="flex items-center justify-between">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "Newsreader, serif",
                letterSpacing: "-0.02em",
              }}
              className="text-[26px] font-medium leading-none"
            >
              Flora &amp; Bloom.
            </Link>

            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 active:scale-95 ${
                solid
                  ? "border-[#4a2f3a]/20 bg-[#fff3e6]/80 text-[#4a2f3a] hover:bg-[#4a2f3a] hover:text-[#fff3e6]"
                  : "border-[#fff3e6]/25 bg-[#fff3e6]/10 text-[#fff3e6] hover:bg-[#fff3e6] hover:text-[#4a2f3a]"
              }`}
            >
              <X size={19} strokeWidth={1.6} />
            </button>
          </div>

          {/* Search Bar */}
          <div
            className="fb-menu-item mt-7"
            style={{ animationDelay: "0.06s" }}
            ref={mobileSearchRef}
          >
            <div className="relative">
              <form
                onSubmit={(e) => {
                  handleSearch(e);
                  setMenuOpen(false);
                }}
              >
                <Search
                  size={16}
                  strokeWidth={1.6}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 opacity-55"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => suggestions.length > 0 && setShowSugg(true)}
                  placeholder="Search flowers, plants, gifts…"
                  className={`w-full rounded-full border py-3 pl-11 pr-10 text-[14px] transition-colors focus:outline-none ${
                    solid
                      ? "border-[#4a2f3a]/15 bg-[#fff3e6]/90 text-[#4a2f3a] placeholder:text-[#4a2f3a]/45 focus:border-[#4a2f3a]/45"
                      : "border-[#fff3e6]/20 bg-[#fff3e6]/[0.08] text-[#fff3e6] placeholder:text-[#fff3e6]/50 focus:border-[#fff3e6]/55"
                  }`}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-4 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100"
                  >
                    <X size={15} strokeWidth={1.8} />
                  </button>
                )}
              </form>

              {showSugg && (productsLoading || suggestions.length > 0) && (
                <SearchDropdown
                  suggestions={suggestions}
                  loading={productsLoading}
                  query={query}
                  onSelect={handleSuggClick}
                  onViewAll={(e) => {
                    handleSearch(e);
                    setMenuOpen(false);
                  }}
                  compact
                />
              )}
            </div>
          </div>

          {/* Staggered Editorial Navigation Links */}
          <nav className="my-auto py-8" aria-label="Mobile menu links">
            <div className="divide-y divide-current/[0.1]">
              {shopNavLinks.map(({ label, href }, idx) => {
                const active = location.pathname === href;
                return (
                  <Link
                    key={label}
                    to={href}
                    onClick={() => setMenuOpen(false)}
                    style={{ animationDelay: `${0.1 + idx * 0.055}s` }}
                    className="fb-menu-item group flex items-center justify-between py-4 transition-opacity hover:opacity-100"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        style={{ fontFamily: "Newsreader, serif" }}
                        className={`text-[13px] italic ${
                          active ? "text-[#b04a60]" : "opacity-45"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        style={{ fontFamily: "Newsreader, serif" }}
                        className={`text-[34px] leading-none tracking-[-0.02em] transition-colors sm:text-[40px] ${
                          active
                            ? "italic text-[#b04a60]"
                            : "group-hover:text-[#b04a60]"
                        }`}
                      >
                        {label}
                      </span>
                    </div>

                    <span
                      className={`text-[16px] transition-transform duration-300 group-hover:translate-x-1.5 ${
                        active ? "text-[#b04a60]" : "opacity-40"
                      }`}
                    >
                      →
                    </span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Footer Bar: Theme Toggle & CTA */}
          <div
            className="fb-menu-item flex items-center justify-between gap-3 border-t pt-5"
            style={{
              animationDelay: "0.38s",
              borderColor: solid
                ? "rgba(74, 47, 58, 0.12)"
                : "rgba(255, 243, 230, 0.14)",
            }}
          >
            <button
              onClick={toggleTheme}
              aria-label={
                isDark ? "Switch to light theme" : "Switch to dark theme"
              }
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10.5px] font-medium uppercase tracking-[0.16em] transition-all ${
                solid
                  ? "border-[#4a2f3a]/15 bg-[#fff3e6]/80 text-[#4a2f3a] hover:border-[#4a2f3a]/40"
                  : "border-[#fff3e6]/20 bg-[#fff3e6]/[0.08] text-[#fff3e6] hover:bg-[#fff3e6]/[0.16]"
              }`}
            >
              {isDark ? (
                <Sun size={13} strokeWidth={1.6} />
              ) : (
                <Moon size={13} strokeWidth={1.6} />
              )}
              <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
            </button>

            <Link
              to="/flowers"
              onClick={() => setMenuOpen(false)}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-all ${
                solid
                  ? "bg-[#4a2f3a] text-[#fff3e6] hover:bg-[#b04a60]"
                  : "bg-[#fff3e6] text-[#4a2f3a] hover:bg-[#f3e6cf]"
              }`}
            >
              Shop Now →
            </Link>
          </div>
        </div>
      )}

      <MobileBottomNav />
    </>
  );
};

/* ─── Search dropdown ─── */
const SearchDropdown = ({
  suggestions,
  query,
  onSelect,
  onViewAll,
  compact,
  loading,
}) => (
  <div className="absolute top-full left-0 right-0 mt-2 bg-[#fff3e6]/95 text-[#4a2f3a] backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_-12px_rgba(74,47,58,0.22)] border border-[#4a2f3a]/10 overflow-hidden z-50 min-w-[260px]">
    {loading ? (
      <Loader size="sm" className="py-5" />
    ) : (
      suggestions.map((p) => (
        <Link
          key={p.id}
          to={`/product/${p.id}`}
          onMouseDown={(event) => event.stopPropagation()}
          onClick={() => onSelect(p)}
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#f3e6cf]/70 transition-colors text-left border-b border-[#4a2f3a]/10 last:border-0"
        >
          <div
            className={`rounded-xl overflow-hidden flex-shrink-0 ${compact ? "w-9 h-9" : "w-10 h-10"}`}
          >
            <img
              src={p.images[0]}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p
              className={`font-medium text-[#4a2f3a] truncate ${compact ? "text-xs" : "text-sm"}`}
            >
              {p.name}
            </p>
            <p
              className={`text-[#4a2f3a]/60 ${compact ? "text-[10px]" : "text-xs"}`}
            >
              {p.category}
              {!compact && ` · ${p.tag}`}
            </p>
          </div>
          <p
            className={`font-semibold text-[#b04a60] flex-shrink-0 ${compact ? "text-xs" : "text-sm"}`}
          >
            ₹{p.price.toLocaleString()}
          </p>
        </Link>
      ))
    )}
    <div className="px-4 py-2.5 bg-[#f3e6cf]/60 border-t border-[#4a2f3a]/10">
      <button
        onClick={onViewAll}
        className="text-xs text-[#b04a60] font-semibold hover:underline"
      >
        View all results for &quot;{query}&quot; →
      </button>
    </div>
  </div>
);

export default Navbar;
