import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice";
import { useCartFly } from "../../contexts/CartFlyContext";
import {
  toggleWishlist,
  selectIsWishlisted,
} from "../../features/user/wishlistSlice";
import { Heart, ShoppingBag, Star, Droplets, Sun, Check } from "lucide-react";

const PlantCard = ({ product, breadcrumbPath, breadcrumbName }) => {
  const dispatch = useDispatch();
  const { flyToCart, flyToWishlist } = useCartFly() || {};
  const navigate = useNavigate();
  const isWished = useSelector(selectIsWishlisted(product.id));
  const [added, setAdded] = useState(false);

  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;

  const handleAdd = (e) => {
    e.stopPropagation();
    const dispatchAdd = () => {
      dispatch(
        addToCart({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          size: product.sizes?.[0]?.label || "Small Pot",
          qty: 1,
        }),
      );
      setAdded(true);
      setTimeout(() => setAdded(false), 1800);
    };
    if (flyToCart) {
      flyToCart({
        image: product.images?.[0],
        sourceEl: e.currentTarget,
        onComplete: dispatchAdd,
      });
    } else {
      dispatchAdd();
    }
  };

  const handleWish = (e) => {
    e.stopPropagation();
    const payload = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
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

  return (
    <article
      onClick={() =>
        navigate(`/product/${product.id}`, {
          state: {
            breadcrumbName,
            breadcrumbPath,
          },
        })
      }
      style={{
        fontFamily: '"Instrument Sans", sans-serif',
        WebkitFontSmoothing: "antialiased",
      }}
      className="group flex h-full cursor-pointer flex-col text-[#4a2f3a]"
    >
      {/* ── Frameless Full-Bleed Image Surface ── */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#f3e6cf]/60">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />

        {/* Soft bottom gradient for floating actions */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a1720]/40 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

        {/* Top row: quiet badge + floating heart */}
        <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between">
          {product.badge ? (
            <span className="rounded-full bg-[#4a2f3a]/85 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-[#fff3e6] backdrop-blur-md">
              {product.badge}
            </span>
          ) : (
            <span />
          )}

          <button
            onClick={handleWish}
            aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
            className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 ${
              isWished
                ? "bg-[#b04a60] text-[#fff3e6]"
                : "bg-[#fff3e6]/80 text-[#4a2f3a] hover:bg-[#fff3e6]"
            }`}
          >
            <Heart
              size={14}
              strokeWidth={1.6}
              className={isWished ? "fill-[#fff3e6]" : ""}
            />
          </button>
        </div>

        {/* Slide-up glass Quick-Add strip on hover (always accessible via button below on mobile) */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-end justify-between gap-2">
          {/* Minimal care metadata directly on the photo */}
          <div className="flex items-center gap-2 rounded-full bg-[#fff3e6]/85 px-2.5 py-1 text-[9px] font-medium text-[#4a2f3a] backdrop-blur-md">
            <span className="inline-flex items-center gap-1">
              <Droplets
                size={10}
                strokeWidth={1.7}
                className="text-[#4a2f3a]"
              />
              Low
            </span>
            <span className="h-2.5 w-px bg-[#4a2f3a]/20" />
            <span className="inline-flex items-center gap-1">
              <Sun size={10} strokeWidth={1.7} className="text-[#b04a60]" />
              Bright
            </span>
          </div>

          {/* Floating quick-add button */}
          <button
            onClick={handleAdd}
            aria-label={`Add ${product.name} to bag`}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md transition-all duration-300 active:scale-95 ${
              added
                ? "bg-[#b04a60] text-[#fff3e6]"
                : "bg-[#fff3e6]/95 text-[#4a2f3a] hover:bg-[#4a2f3a] hover:text-[#fff3e6]"
            }`}
          >
            {added ? (
              <Check size={11} strokeWidth={2} />
            ) : (
              <ShoppingBag size={11} strokeWidth={1.7} />
            )}
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>

      {/* ── Open Editorial Copy (no card box, sits straight on the page) ── */}
      <div className="flex flex-1 flex-col px-0.5 pt-3">
        {/* Category tag + rating on one clean line */}
        <div className="mb-1 flex items-center justify-between gap-2">
          <p className="truncate text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#b04a60]">
            {product.tag}
          </p>
          <div className="flex shrink-0 items-center gap-1 text-[#4a2f3a]/70">
            <Star
              size={10}
              strokeWidth={1.6}
              className="fill-[#b04a60] text-[#b04a60]"
            />
            <span
              style={{ fontFamily: "Newsreader, serif" }}
              className="text-[12.5px] italic font-semibold leading-none text-[#4a2f3a]"
            >
              {product.rating}
            </span>
            <span className="text-[10px] text-[#4a2f3a]/45">
              ({product.reviews?.toLocaleString()})
            </span>
          </div>
        </div>

        {/* Serif Title */}
        <h3
          style={{ fontFamily: "Newsreader, serif" }}
          className="mb-2 line-clamp-2 text-[17px] font-normal leading-[1.2] tracking-[-0.012em] text-[#4a2f3a] transition-colors duration-300 group-hover:text-[#b04a60] sm:text-[19px]"
        >
          {product.name}
        </h3>

        {/* Price line with hairline rule */}
        <div className="mt-auto flex items-baseline justify-between border-t border-[#4a2f3a]/10 pt-2">
          <div className="flex items-baseline gap-2">
            <span
              style={{ fontFamily: "Newsreader, serif" }}
              className="text-[18px] italic font-medium leading-none text-[#4a2f3a]"
            >
              ₹{product.price.toLocaleString()}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-[11px] text-[#4a2f3a]/40 line-through">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {discount > 0 && (
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#b04a60]">
              −{discount}%
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default PlantCard;
