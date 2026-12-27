import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Heart, Star, ShoppingBag, Check, ArrowUpRight } from "lucide-react";
import {
  selectIsWishlisted,
  toggleWishlist,
} from "../../features/user/wishlistSlice";
import { addToCart } from "../../features/cart/cartSlice";
import { useCartFly } from "../../contexts/CartFlyContext";

const ShopCard = ({
  product,
  onAddToCart,
  getFlowerImageForProduct,
  FLOWER_ONLY_IMAGES,
  breadcrumbName,
  breadcrumbPath,
}) => {
  const dispatch = useDispatch();
  const { flyToCart, flyToWishlist } = useCartFly() || {};
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const isWished = useSelector(selectIsWishlisted(product.id));

  const [added, setAdded] = useState(false);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes?.[0]?.label || "Medium",
  );
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const sizes = product.sizes?.length ? product.sizes : [{ label: "Standard" }];

  const primaryImg = getFlowerImageForProduct(product);
  const secondaryImg =
    product.images?.[1] && product.images[1] !== primaryImg
      ? product.images[1]
      : null;

  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;

  /* ── Subtle 3D tilt + light sheen on desktop pointer move ── */
  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 5,
      ry: (x - 0.5) * 5,
      mx: x * 100,
      my: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    const dispatchAdd = () => {
      dispatch(
        addToCart({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images?.[0] || primaryImg,
          size: selectedSize,
          qty: 1,
        }),
      );
      setAdded(true);
      onAddToCart?.(product.name);
      setTimeout(() => setAdded(false), 1900);
    };

    if (flyToCart) {
      flyToCart({
        image: product.images?.[0] || primaryImg,
        sourceEl: e.currentTarget,
        onComplete: dispatchAdd,
      });
    } else {
      dispatchAdd();
    }
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    const payload = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || primaryImg,
      category: product.category,
    };
    if (!isWished && flyToWishlist) {
      flyToWishlist({
        sourceEl: e.currentTarget,
        onComplete: () => dispatch(toggleWishlist(payload)),
      });
    } else {
      dispatch(toggleWishlist(payload));
    }
  };

  const handleSizeSelect = (e, label) => {
    e.stopPropagation();
    setSelectedSize(label);
  };

  console.log("Card breadcrumbName:", breadcrumbName);
  console.log("Card breadcrumbPath:", breadcrumbPath);

  return (
    <article
      ref={cardRef}
      onClick={() =>
        navigate(`/product/${product.id}`, {
          state: {
            breadcrumbName,
            breadcrumbPath,
          },
        })
      }
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        fontFamily: '"Instrument Sans", sans-serif',
        WebkitFontSmoothing: "antialiased",
        transform: hovered
          ? `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
          : "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)",
        transition: hovered
          ? "transform 120ms ease-out, box-shadow 400ms ease"
          : "transform 500ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 400ms ease",
      }}
      className="group relative flex flex-col h-full rounded-[22px] p-2 sm:p-2.5 cursor-pointer select-none
        bg-[#fff9f2] border border-[#4a2f3a]/[0.08]
        shadow-[0_4px_20px_-10px_rgba(74,47,58,0.12)]
        hover:shadow-[0_24px_50px_-18px_rgba(74,47,58,0.28)]
        hover:border-[#4a2f3a]/[0.16] text-[#4a2f3a]"
    >
      {/* Dynamic specular light overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[22px] z-20 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(320px circle at ${tilt.mx}% ${tilt.my}%, rgba(255,243,230,0.34), transparent 60%)`,
        }}
      />

      {/* ── Image Stage ── */}
      <div className="relative overflow-hidden aspect-square rounded-[16px] bg-[#f3e6cf] shrink-0">
        {/* Primary image */}
        <img
          src={primaryImg}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FLOWER_ONLY_IMAGES.default[0];
          }}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
            secondaryImg
              ? "group-hover:opacity-0 group-hover:scale-[1.06]"
              : "group-hover:scale-[1.06]"
          }`}
        />

        {/* Secondary image crossfade */}
        {secondaryImg && (
          <img
            src={secondaryImg}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-0 scale-[1.02] transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-[1.06]"
          />
        )}

        {/* Editorial vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a1720]/45 via-transparent to-[#2a1720]/10 opacity-70 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />

        {/* Top Row: Badge + Wishlist */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-start justify-between z-10">
          <div className="flex flex-col gap-1 items-start">
            {product.badge && (
              <span className="bg-[#4a2f3a]/90 backdrop-blur-md text-[#fff3e6] text-[8.5px] sm:text-[9.5px] font-medium px-2.5 py-1 rounded-full tracking-[0.18em] uppercase border border-[#fff3e6]/15">
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="bg-[#b04a60] text-[#fff3e6] text-[8.5px] sm:text-[9.5px] font-semibold px-2 py-0.5 rounded-full tracking-[0.1em] uppercase shadow-sm">
                −{discount}%
              </span>
            )}
          </div>

          <button
            onClick={handleWishlist}
            aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full backdrop-blur-md flex items-center justify-center border transition-all duration-300 hover:scale-110 active:scale-95 ${
              isWished
                ? "bg-[#b04a60] border-[#b04a60] text-[#fff3e6] shadow-md"
                : "bg-[#fff3e6]/85 border-[#fff3e6]/60 text-[#4a2f3a] hover:bg-[#fff3e6]"
            }`}
          >
            <Heart
              size={14}
              strokeWidth={1.7}
              className={isWished ? "fill-[#fff3e6]" : ""}
            />
          </button>
        </div>

        {/* Bottom Glass Quick-Size & Tag Bar (slides up on desktop hover) */}
        <div className="absolute inset-x-2.5 bottom-2.5 z-10 flex flex-col gap-1.5">
          {sizes.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="hidden sm:flex items-center justify-center gap-1 p-1 rounded-full bg-[#fff3e6]/85 backdrop-blur-xl border border-white/60 shadow-lg
                translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out"
            >
              {sizes.slice(0, 3).map((sz) => {
                const active = selectedSize === sz.label;
                return (
                  <button
                    key={sz.label}
                    onClick={(e) => handleSizeSelect(e, sz.label)}
                    className={`px-2.5 py-1 rounded-full text-[9px] font-semibold tracking-[0.12em] uppercase transition-all ${
                      active
                        ? "bg-[#4a2f3a] text-[#fff3e6]"
                        : "text-[#4a2f3a]/75 hover:text-[#4a2f3a] hover:bg-[#4a2f3a]/[0.06]"
                    }`}
                  >
                    {sz.label}
                  </button>
                );
              })}
            </div>
          )}

          {product.tag && (
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 bg-[#fff3e6]/88 backdrop-blur-md text-[#4a2f3a] text-[8.5px] sm:text-[9.5px] font-medium px-2.5 py-0.5 rounded-full tracking-[0.06em] truncate max-w-[75%]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#b04a60] shrink-0" />
                {product.tag}
              </span>
              <span className="hidden sm:flex w-6 h-6 rounded-full bg-[#fff3e6]/88 backdrop-blur-md items-center justify-center text-[#4a2f3a] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight size={12} strokeWidth={1.8} />
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ── Editorial Info Block ── */}
      <div className="relative z-10 px-1.5 sm:px-2 pt-3 pb-1 flex flex-col flex-1">
        {/* Category + Rating Row */}
        <div className="flex items-center justify-between gap-2 mb-1">
          <p className="text-[9px] sm:text-[10px] text-[#b04a60] font-semibold tracking-[0.22em] uppercase truncate">
            {product.category}
          </p>
          <div className="flex items-center gap-1 shrink-0">
            <Star
              size={10}
              strokeWidth={1.6}
              className="fill-[#b04a60] text-[#b04a60]"
            />
            <span
              style={{ fontFamily: "Newsreader, serif" }}
              className="italic font-semibold text-[12.5px] text-[#4a2f3a] leading-none"
            >
              {product.rating}
            </span>
            <span className="text-[10px] text-[#4a2f3a]/45 hidden sm:inline">
              ({product.reviews.toLocaleString()})
            </span>
          </div>
        </div>

        {/* Serif Product Title */}
        <h3
          style={{ fontFamily: "Newsreader, serif" }}
          className="text-[16px] sm:text-[19px] font-normal tracking-[-0.014em] text-[#4a2f3a] leading-[1.18] mb-2.5 line-clamp-2 group-hover:text-[#b04a60] transition-colors duration-300"
        >
          {product.name}
        </h3>

        {/* Price + Action CTA pinned to bottom */}
        <div className="mt-auto pt-2.5 border-t border-[#4a2f3a]/[0.09] flex items-center justify-between gap-2">
          <div className="flex flex-col leading-none min-w-0">
            <div className="flex items-baseline gap-1.5">
              <span
                style={{ fontFamily: "Newsreader, serif" }}
                className="italic font-semibold text-[18px] sm:text-[21px] text-[#4a2f3a]"
              >
                ₹{product.price.toLocaleString()}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-[10px] sm:text-[11px] text-[#4a2f3a]/40 line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            {sizes.length > 1 && (
              <span className="text-[9px] text-[#4a2f3a]/50 tracking-[0.06em] mt-1 hidden sm:block">
                {selectedSize}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className={`relative overflow-hidden flex items-center justify-center gap-1.5
              text-[10px] sm:text-[10.5px] font-semibold tracking-[0.16em] uppercase
              px-3.5 sm:px-4 py-2 rounded-full transition-all duration-300 shrink-0 active:scale-95
              ${
                added
                  ? "bg-[#b04a60] text-[#fff3e6] shadow-[0_8px_20px_-6px_rgba(176,74,96,0.55)]"
                  : "bg-[#4a2f3a] text-[#fff3e6] hover:bg-[#b04a60] shadow-[0_6px_16px_-8px_rgba(74,47,58,0.6)]"
              }`}
          >
            {/* Subtle sheen sweep on hover */}
            <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            {added ? (
              <Check size={12} strokeWidth={2.2} className="relative z-10" />
            ) : (
              <ShoppingBag
                size={12}
                strokeWidth={1.7}
                className="relative z-10"
              />
            )}
            <span className="relative z-10">{added ? "Added" : "Add"}</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ShopCard;
