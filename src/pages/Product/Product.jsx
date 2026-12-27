import { useState } from "react";
import { useParams, useNavigate, Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Heart,
  ShoppingBag,
  Star,
  Truck,
  Store,
  ChevronRight,
  ChevronDown,
  Minus,
  Plus,
  Check,
} from "lucide-react";
import { useProductsController } from "../../controllers/useProductsController";
import { addToCart } from "../../features/cart/cartSlice";
import { useCartFly } from "../../contexts/CartFlyContext";
import {
  toggleWishlist,
  selectIsWishlisted,
} from "../../features/user/wishlistSlice";
import Loader from "../../components/ui/Loader/Loader";

const mockReviews = [
  {
    id: 1,
    name: "Priya S.",
    rating: 5,
    date: "April 10, 2025",
    text: "Absolutely stunning! Fresh for 10+ days. Delivery was prompt and the packaging was gorgeous.",
    avatar: "P",
  },
  {
    id: 2,
    name: "Rahul M.",
    rating: 5,
    date: "April 8, 2025",
    text: "Ordered for my wife's anniversary. She was in tears. Premium quality, worth every rupee.",
    avatar: "R",
  },
  {
    id: 3,
    name: "Sneha K.",
    rating: 4,
    date: "April 5, 2025",
    text: "Beautiful flowers and great packaging. Delivery was slightly delayed but still same day.",
    avatar: "S",
  },
];

const RelatedProductCard = ({ p }) => {
  const dispatch = useDispatch();
  const { flyToCart, flyToWishlist } = useCartFly() || {};
  const isWished = useSelector(selectIsWishlisted(p.id));
  const [added, setAdded] = useState(false);

  const handleWish = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const payload = {
      id: p.id,
      name: p.name,
      price: p.price,
      image: p.images[0],
      category: p.category,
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

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const dispatchAdd = () => {
      dispatch(
        addToCart({
          id: p.id,
          name: p.name,
          price: p.price,
          image: p.images[0],
          size: p.sizes?.[0]?.label || "Medium",
          qty: 1,
        }),
      );
      setAdded(true);
      setTimeout(() => setAdded(false), 1600);
    };
    if (flyToCart) {
      flyToCart({
        image: p.images[0],
        sourceEl: e.currentTarget,
        onComplete: dispatchAdd,
      });
    } else {
      dispatchAdd();
    }
  };

  return (
    <Link to={`/product/${p.id}`} className="group flex flex-col">
      {/* Rounded Image Container */}
      <div className="relative mb-3 aspect-square overflow-hidden rounded-2xl bg-[#eceef0]">
        <img
          src={p.images[0]}
          alt={p.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Top-right floating Heart button */}
        <button
          onClick={handleWish}
          aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#2a1d22] shadow-sm transition-transform duration-200 hover:scale-105"
        >
          <Heart
            size={16}
            strokeWidth={1.7}
            className={isWished ? "fill-[#b04a60] text-[#b04a60]" : ""}
          />
        </button>
      </div>

      {/* Product Title */}
      <h3 className="mb-1.5 truncate text-[15px] font-semibold text-[#1a1a1a] transition-colors group-hover:text-[#b04a60]">
        {p.name}
      </h3>

      {/* Star Rating Row */}
      <div className="mb-2.5 flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            size={12}
            className={
              s <= Math.round(p.rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-gray-200 text-gray-200"
            }
          />
        ))}
        <span className="ml-1 text-[12px] font-medium text-gray-500">
          {p.rating}
        </span>
      </div>

      {/* Price + Square Rounded "+" Button */}
      <div className="mt-auto flex items-center justify-between">
        <p className="text-[15px] font-semibold text-[#1a1a1a]">
          ₹{p.price.toLocaleString()}.00
        </p>

        <button
          onClick={handleAdd}
          aria-label={`Add ${p.name} to bag`}
          className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-200 active:scale-95 ${
            added
              ? "border-[#b04a60] bg-[#b04a60] text-white"
              : "border-gray-200 bg-white text-[#1a1a1a] hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white"
          }`}
        >
          {added ? (
            <Check size={16} strokeWidth={2} />
          ) : (
            <Plus size={16} strokeWidth={1.8} />
          )}
        </button>
      </div>
    </Link>
  );
};

/* ── Minimal Accordion Row ───────────────────────────────────── */
const AccordionItem = ({ title, isOpen, onToggle, children }) => (
  <div className="border-b border-[#4a2f3a]/15">
    <button
      onClick={onToggle}
      className="flex w-full items-center justify-between py-4 text-left text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4a2f3a] transition-colors hover:text-[#b04a60]"
    >
      <span>{title}</span>
      <ChevronDown
        size={15}
        strokeWidth={1.6}
        className={`transition-transform duration-300 ${
          isOpen ? "rotate-180" : ""
        }`}
      />
    </button>
    <div
      className={`grid transition-all duration-300 ease-out ${
        isOpen
          ? "grid-rows-[1fr] pb-5 opacity-100"
          : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="overflow-hidden text-[12px] leading-relaxed text-[#4a2f3a]/75">
        {children}
      </div>
    </div>
  </div>
);

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const { flyToCart, flyToWishlist } = useCartFly() || {};
  const { products, loading } = useProductsController();
  const product = products.find((item) => item.id === Number(id));

  const [selectedSize, setSelectedSize] = useState(0);
  const [qty, setQty] = useState(1);
  const [addedAnim, setAddedAnim] = useState(false);
  const [openSection, setOpenSection] = useState("desc");
  const isWished = useSelector(selectIsWishlisted(product?.id));

  const breadcrumbName = location.state?.breadcrumbName || "Shop";
  const breadcrumbPath = location.state?.breadcrumbPath || "/shop";
  console.log("Location:", location);
  console.log("Breadcrumb State:", location.state);
  console.log("Breadcrumb Name:", location.state?.breadcrumbName);
  console.log("Breadcrumb Path:", location.state?.breadcrumbPath);

  if (loading) {
    return <Loader fullScreen />;
  }

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffdf9] pt-[76px]">
        <div className="text-center">
          <p
            style={{ fontFamily: "Newsreader, serif" }}
            className="mb-4 text-3xl text-[#4a2f3a]/50"
          >
            Product not found
          </p>
          <Link
            to="/flowers"
            className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b04a60] hover:underline"
          >
            Browse flowers →
          </Link>
        </div>
      </div>
    );
  }

  const currentSize = product.sizes[selectedSize];
  const discount =
    product.originalPrice > currentSize.price
      ? Math.round(
          ((product.originalPrice - currentSize.price) /
            product.originalPrice) *
            100,
        )
      : 0;
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const galleryTop = product.images.slice(0, 2);
  const galleryBottom = product.images.slice(2, 5);

  const handleAddToCart = (event) => {
    const dispatchAdd = () => {
      dispatch(
        addToCart({
          id: product.id,
          name: product.name,
          price: currentSize.price,
          image: product.images[0],
          size: currentSize.label,
          qty,
        }),
      );
      setAddedAnim(true);
      setTimeout(() => setAddedAnim(false), 2000);
    };
    if (flyToCart) {
      flyToCart({
        image: product.images?.[0],
        sourceEl: event.currentTarget,
        onComplete: dispatchAdd,
      });
    } else {
      dispatchAdd();
    }
  };

  const handleBuyNow = (event) => {
    const dispatchAdd = () => {
      dispatch(
        addToCart({
          id: product.id,
          name: product.name,
          price: currentSize.price,
          image: product.images[0],
          size: currentSize.label,
          qty,
        }),
      );
      navigate("/checkout");
    };
    if (flyToCart) {
      flyToCart({
        image: product.images?.[0],
        sourceEl: event.currentTarget,
        onComplete: dispatchAdd,
      });
    } else {
      dispatchAdd();
    }
  };

  const handleWishlist = (event) => {
    const payload = {
      id: product.id,
      name: product.name,
      price: currentSize.price,
      image: product.images[0],
      category: product.category,
    };

    if (!isWished && flyToWishlist) {
      flyToWishlist({
        sourceEl: event.currentTarget,
        onComplete: () => dispatch(toggleWishlist(payload)),
      });
    } else {
      dispatch(toggleWishlist(payload));
    }
  };

  const toggle = (key) => setOpenSection((prev) => (prev === key ? null : key));

  return (
    <div
      className="min-h-screen bg-[#fffdf9] pt-[68px] text-[#4a2f3a] md:pt-[20px]"
      style={{
        fontFamily: '"Instrument Sans", sans-serif',
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {/* ── Breadcrumb ── */}
      <div className="mx-auto max-w-[1400px] px-4 py-4 md:px-8">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#4a2f3a]/50">
          <Link to="/" className="transition-colors hover:text-[#4a2f3a]">
            Home
          </Link>
          <ChevronRight size={11} strokeWidth={1.6} />
          <Link
            to={breadcrumbPath}
            className="transition-colors hover:text-[#4a2f3a]"
          >
            {breadcrumbName}
          </Link>
          <ChevronRight size={11} strokeWidth={1.6} />
          <span className="truncate max-w-[220px] font-medium text-[#4a2f3a]">
            {product.name}
          </span>
        </div>
      </div>

      {/* ── Main Luxury 2-Column Layout ── */}
      <div className="mx-auto max-w-[1400px] px-4 pb-20 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ── LEFT: Editorial Studio Photo Grid (8 cols) ── */}
          <div className="lg:col-span-8">
            {/* Desktop / Tablet Masonry Grid (2 up, 3 down like screenshot) */}
            <div className="hidden space-y-2.5 sm:block">
              {/* Top Row: 2 large photos */}
              <div
                className={`grid gap-2.5 ${
                  galleryTop.length === 2 ? "grid-cols-2" : "grid-cols-1"
                }`}
              >
                {galleryTop.map((img, i) => (
                  <div
                    key={i}
                    className="group relative aspect-[4/5] overflow-hidden bg-[#f4f1ec]"
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                ))}
              </div>

              {/* Bottom Row: up to 3 photos */}
              {galleryBottom.length > 0 && (
                <div
                  className={`grid gap-2.5 ${
                    galleryBottom.length >= 3
                      ? "grid-cols-3"
                      : galleryBottom.length === 2
                        ? "grid-cols-2"
                        : "grid-cols-1"
                  }`}
                >
                  {galleryBottom.map((img, i) => (
                    <div
                      key={i}
                      className="group relative aspect-[4/5] overflow-hidden bg-[#f4f1ec]"
                    >
                      <img
                        src={img}
                        alt={`${product.name} detail ${i + 3}`}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Horizontal Swipe Gallery */}
            <div
              className="flex snap-x snap-mandatory gap-2 overflow-x-auto sm:hidden"
              style={{ scrollbarWidth: "none" }}
            >
              {product.images.map((img, i) => (
                <div
                  key={i}
                  className="aspect-[4/5] w-[88%] shrink-0 snap-center overflow-hidden bg-[#f4f1ec]"
                >
                  <img
                    src={img}
                    alt={`${product.name} ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Sticky Minimalist Purchase Panel (4 cols) ── */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[100px]">
              {/* Label */}
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#4a2f3a]/65">
                {product.badge || product.category}
              </p>

              {/* Title (Editorial uppercase serif) */}
              <h1
                style={{ fontFamily: "Newsreader, serif" }}
                className="mb-3 text-[26px] font-normal uppercase leading-[1.12] tracking-[0.01em] text-[#2a1d22] md:text-[30px]"
              >
                {product.name}
              </h1>

              {/* Price */}
              <div className="mb-1.5 flex items-baseline gap-2.5">
                <span className="text-[19px] font-semibold tracking-[-0.01em] text-[#2a1d22]">
                  ₹{currentSize.price.toLocaleString()}.00
                </span>
                {discount > 0 && (
                  <>
                    <span className="text-[13px] text-[#4a2f3a]/40 line-through">
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#b04a60]">
                      −{discount}%
                    </span>
                  </>
                )}
              </div>

              {/* Quiet installment / rating note */}
              <p className="mb-6 text-[11px] text-[#4a2f3a]/60">
                Inclusive of all taxes · Rated{" "}
                <span className="font-semibold text-[#4a2f3a]">
                  {product.rating}
                </span>{" "}
                ({product.reviews?.toLocaleString()})
              </p>

              {/* Size Selector */}
              <div className="mb-6">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#4a2f3a]">
                    Size
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.12em] text-[#4a2f3a]/55 underline underline-offset-4">
                    {currentSize.stems} stems
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3">
                  {product.sizes.map((size, i) => {
                    const active = selectedSize === i;
                    return (
                      <button
                        key={size.label}
                        onClick={() => setSelectedSize(i)}
                        className={`border py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.1em] transition-all duration-200
                          ${
                            active
                              ? "border-[#2a1d22] bg-[#2a1d22] text-[#fffdf9]"
                              : "border-[#4a2f3a]/15 bg-white text-[#4a2f3a] hover:border-[#4a2f3a]/50"
                          }`}
                      >
                        {size.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Row */}
              <div className="mb-4 flex items-center justify-between border border-[#4a2f3a]/15 bg-white px-3 py-1.5">
                <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#4a2f3a]/60">
                  Quantity
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-1 text-[#4a2f3a]/70 transition-colors hover:text-[#4a2f3a]"
                  >
                    <Minus size={13} strokeWidth={1.6} />
                  </button>
                  <span className="w-5 text-center text-xs font-semibold">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-1 text-[#4a2f3a]/70 transition-colors hover:text-[#4a2f3a]"
                  >
                    <Plus size={13} strokeWidth={1.6} />
                  </button>
                </div>
              </div>

              {/* Primary Dark "ADD TO BAG" Button */}
              <div className="mb-2.5 flex gap-2">
                <button
                  onClick={handleAddToCart}
                  className={`flex flex-1 items-center justify-center gap-2 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300
                    ${
                      addedAnim
                        ? "bg-[#b04a60] text-[#fff3e6]"
                        : "bg-[#1a1a1a] text-white hover:bg-[#4a2f3a]"
                    }`}
                >
                  {addedAnim ? (
                    <>
                      <Check size={14} strokeWidth={2} />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={14} strokeWidth={1.6} />
                      Add to Bag
                    </>
                  )}
                </button>

                <button
                  onClick={handleWishlist}
                  aria-label="Toggle wishlist"
                  className={`flex w-12 shrink-0 items-center justify-center border transition-colors
                    ${
                      isWished
                        ? "border-[#b04a60] bg-[#b04a60]/5 text-[#b04a60]"
                        : "border-[#4a2f3a]/20 bg-white text-[#4a2f3a] hover:border-[#4a2f3a]"
                    }`}
                >
                  <Heart
                    size={16}
                    strokeWidth={1.6}
                    className={isWished ? "fill-[#b04a60]" : ""}
                  />
                </button>
              </div>

              {/* Secondary Buy Now button */}
              <button
                onClick={handleBuyNow}
                className="mb-6 w-full border border-[#1a1a1a] bg-transparent py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1a1a1a] transition-colors hover:bg-[#f3e6cf]/60"
              >
                Buy Now — ₹{(currentSize.price * qty).toLocaleString()}
              </button>

              {/* Delivery lines (matching screenshot) */}
              <div className="mb-6 space-y-2.5 text-[11.5px] text-[#4a2f3a]/75">
                <div className="flex items-start gap-2.5">
                  <Truck
                    size={14}
                    strokeWidth={1.6}
                    className="mt-0.5 shrink-0 text-[#4a2f3a]"
                  />
                  <span>
                    Order now, complimentary express delivery —{" "}
                    {product.deliveryInfo}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Store
                    size={14}
                    strokeWidth={1.6}
                    className="mt-0.5 shrink-0 text-[#4a2f3a]"
                  />
                  <span>
                    Order now, complimentary collect in studio available.
                  </span>
                </div>
              </div>

              {/* Hairline Accordions */}
              <div className="border-t border-[#4a2f3a]/15">
                <AccordionItem
                  title="Product Description"
                  isOpen={openSection === "desc"}
                  onToggle={() => toggle("desc")}
                >
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4a2f3a]/55">
                    {product.tag}
                  </p>
                  <p>{product.description}</p>
                </AccordionItem>

                <AccordionItem
                  title="Product Details"
                  isOpen={openSection === "details"}
                  onToggle={() => toggle("details")}
                >
                  <ul className="space-y-1.5">
                    <li>Category: {product.category}</li>
                    <li>
                      Selected Size: {currentSize.label} ({currentSize.stems}{" "}
                      stems)
                    </li>
                    <li>Perfect for: {product.occasions.join(", ")}</li>
                  </ul>
                </AccordionItem>

                <AccordionItem
                  title="Our Commitment"
                  isOpen={openSection === "commit"}
                  onToggle={() => toggle("commit")}
                >
                  <p>
                    Every bouquet is hand-arranged by our florists using
                    ethically sourced blooms, backed by our 7-day freshness
                    guarantee and recyclable wrapping.
                  </p>
                </AccordionItem>
              </div>
            </div>
          </div>
        </div>

        {/* ── Reviews ─────────────────────────────────── */}
        <section className="mt-24 border-t border-[#4a2f3a]/10 pt-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#b04a60]">
                Testimonials
              </p>
              <h2
                style={{ fontFamily: "Newsreader, serif" }}
                className="text-3xl font-normal tracking-[-0.015em] text-[#2a1d22]"
              >
                Customer Reviews
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#4a2f3a]/70">
              <Star size={13} className="fill-[#b04a60] text-[#b04a60]" />
              <span className="font-semibold text-[#4a2f3a]">
                {product.rating}
              </span>
              <span>({product.reviews?.toLocaleString()} reviews)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {mockReviews.map((r) => (
              <div key={r.id} className="border-t border-[#4a2f3a]/15 pt-5">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3e6cf] text-xs font-semibold text-[#4a2f3a]">
                      {r.avatar}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#4a2f3a]">
                        {r.name}
                      </p>
                      <p className="text-[10px] text-[#4a2f3a]/45">{r.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={10}
                        className={
                          s <= r.rating
                            ? "fill-[#b04a60] text-[#b04a60]"
                            : "fill-[#4a2f3a]/15 text-[#4a2f3a]/15"
                        }
                      />
                    ))}
                  </div>
                </div>
                <p
                  style={{ fontFamily: "Newsreader, serif" }}
                  className="text-[15px] italic leading-relaxed text-[#4a2f3a]/80"
                >
                  &ldquo;{r.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Related Products ─────────────────────────── */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-[#4a2f3a]/10 pt-14">
            <h2
              style={{ fontFamily: "Newsreader, serif" }}
              className="mb-8 text-3xl font-normal tracking-[-0.015em] text-[#2a1d22]"
            >
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {related.map((p) => {
                return <RelatedProductCard key={p.id} p={p} />;
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
