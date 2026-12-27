import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Heart, Plus, Check, Star } from "lucide-react";
import { addToCart } from "../../features/cart/cartSlice";
import { useCartFly } from "../../contexts/CartFlyContext";
import {
  toggleWishlist,
  selectIsWishlisted,
} from "../../features/user/wishlistSlice";

const ProductCard = ({ product, breadcrumbPath, breadcrumbName }) => {
  const dispatch = useDispatch();
  const { flyToCart, flyToWishlist } = useCartFly() || {};
  const navigate = useNavigate();
  const isWished = useSelector(selectIsWishlisted(product.id));
  const [added, setAdded] = useState(false);

  const hasDiscount = product.originalPrice > product.price;

  const handleAdd = (e) => {
    e.stopPropagation();
    const dispatchAdd = () => {
      dispatch(
        addToCart({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          size: "Medium",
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

  const handleWishlist = (e) => {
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
      {/* ── Image ── */}
      <div className="relative aspect-[4/5] w-full overflow-hidden  bg-[#f3e6cf]/60">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Quiet Wishlist Icon */}
        <button
          onClick={handleWishlist}
          aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#fff3e6]/90 text-[#4a2f3a] backdrop-blur-sm transition-all duration-200 hover:bg-[#fff3e6]"
        >
          <Heart
            size={14}
            strokeWidth={1.6}
            className={isWished ? "fill-[#b04a60] text-[#b04a60]" : ""}
          />
        </button>

        {/* Single optional badge */}
        {product.badge && (
          <span className="absolute left-3 top-3 bg-[#4a2f3a] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-[#fff3e6] rounded-full">
            {product.badge}
          </span>
        )}

        {/* Quick-Add Pill — slides in softly on hover */}
        <button
          onClick={handleAdd}
          className={`absolute bottom-3 left-3 right-3 flex items-center justify-center gap-1.5 rounded-full py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] backdrop-blur-md transition-all duration-300
            ${
              added
                ? "bg-[#b04a60] text-[#fff3e6] opacity-100 translate-y-0"
                : "bg-[#fff3e6]/95 text-[#4a2f3a] hover:bg-[#4a2f3a] hover:text-[#fff3e6] sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
            }`}
        >
          {added ? (
            <>
              <Check size={12} strokeWidth={2} />
              Added to Bag
            </>
          ) : (
            <>
              <Plus size={12} strokeWidth={2} />
              Add to Bag
            </>
          )}
        </button>
      </div>

      {/* ── Clean Info Block ── */}
      <div className="flex flex-1 flex-col pt-3.5 px-0.5">
        <div className="flex items-center justify-between gap-2 mb-1">
          <p className="truncate text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#4a2f3a]/55">
            {product.tag}
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-[#4a2f3a]/70">
            <Star
              size={10}
              strokeWidth={1.6}
              className="fill-[#b04a60] text-[#b04a60]"
            />
            <span
              style={{ fontFamily: "Newsreader, serif" }}
              className="italic font-medium text-[12.5px] text-[#4a2f3a]"
            >
              {product.rating}
            </span>
          </span>
        </div>

        <h3
          style={{ fontFamily: "Newsreader, serif" }}
          className="line-clamp-1 text-[17px] font-normal tracking-[-0.01em] text-[#4a2f3a] transition-colors duration-200 group-hover:text-[#b04a60] sm:text-[18px]"
        >
          {product.name}
        </h3>

        <div className="mt-1.5 flex items-baseline gap-2">
          <span
            style={{ fontFamily: "Newsreader, serif" }}
            className="text-[16px] italic font-medium text-[#4a2f3a] sm:text-[17px]"
          >
            ₹{product.price.toLocaleString()}
          </span>
          {hasDiscount && (
            <span className="text-[11px] text-[#4a2f3a]/40 line-through">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
