import { FC, useEffect, useMemo, useState, lazy, Suspense } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Gem,
  Heart,
  ShieldCheck,
  MessageCircleHeart,
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  Instagram,
} from "lucide-react";
import TrendingProducts from "../components/TrendingProducts";
import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import { useAppDispatch } from "../redux/hooks";
import BASE_URL from "../config/apiconfig";
import { updateNewList, updateFeaturedList } from "../redux/features/productSlice";
import { Product } from "../models/Product";

const LiquidDivider = lazy(() => import("../components/resin/LiquidDivider"));
const ResinPourStory = lazy(() => import("../components/resin/ResinPourStory"));
const ResinReveal = lazy(() => import("../components/resin/ResinReveal"));
import LiquidButton from "../components/resin/LiquidButton";

interface Category {
  category: string;
  products: Product[];
}

interface GoogleReview {
  _id: string;
  reviewId: string;
  placeId: string;
  businessName: string;
  reviewerName: string;
  rating: number;
  text: string;
  reviewUrl: string;
  businessUrl: string;
  lastSyncedAt: string;
}

const GOOGLE_BUSINESS_URL = "https://share.google/zVsWuubvu3dGUWGbM";
const INSTAGRAM_URL = "https://www.instagram.com/aaraksha_resin__art";
const WHATSAPP_URL = "https://wa.me/919033094705?text=Hi%20Aaraksha%20Resin%20Art%2C%20I%20would%20like%20to%20place%20a%20custom%20order.";

const heroImages = [
  { src: "/logo1.jpg", alt: "Aaraksha resin art signature piece", cls: "top-4 left-2 sm:left-6 w-[48%] rotate-[-5deg] z-20" },
  { src: "/banner.png", alt: "Handcrafted resin collection", cls: "top-10 right-0 w-[46%] rotate-[6deg] z-10" },
  { src: "/mahakumbh.jpg", alt: "Custom resin coaster art", cls: "bottom-6 left-8 sm:left-14 w-[42%] rotate-[4deg] z-30" },
  { src: "/gbkeychains.jpg", alt: "Personalized resin keychains", cls: "bottom-0 right-4 sm:right-8 w-[40%] rotate-[-6deg] z-20" },
];

const categoryItems = [
  { name: "Nameplates", image: "/logo1.jpg", category: "Resin Name plate" },
  { name: "Bouquet Preservation", image: "/mahakumbh.jpg", category: "Boquet preservation" },
  { name: "Resin Photoframes", image: "/banner.png", category: "Resin Photoframe" },
  { name: "Resin Clocks", image: "/logo1.jpg", category: "Resin Clock" },
];



const Home: FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const reduceMotion = useReducedMotion();

  const [reviews, setReviews] = useState<GoogleReview[]>([]);
  const [currentReview, setCurrentReview] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [beforeAfter, setBeforeAfter] = useState(52);

  // ============================================================
  // FETCH PRODUCTS (kept intact)
  // ============================================================
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${BASE_URL}/products/all`);
        if (!response.ok) throw new Error("Failed to fetch products");
        const { categories } = await response.json();
        const productList: Product[] = [];

        categories.forEach(({ category, products }: Category) => {
          products.forEach((product: Product) => {
            productList.push({
              _id: product._id,
              title: product.title,
              images: Array.isArray(product.images)
                ? product.images.map((img) => (img.startsWith("/") ? `${BASE_URL}${img}` : img))
                : ["default_image_url"],
              price: product.price,
              rating: product.rating || 0,
              description: product.description,
              category,
              discountPercentage: product.discountPercentage,
              stock: product.stock,
            });
          });
        });

        dispatch(updateFeaturedList(productList));
        dispatch(updateNewList(productList.slice(8, 16)));
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, [dispatch]);

  // ============================================================
  // FETCH GOOGLE REVIEWS (kept intact)
  // ============================================================
  useEffect(() => {
    const fetchGoogleReviews = async () => {
      try {
        const response = await fetch("https://e-commerce-website-sfiy.onrender.com/google-reviews/");
        if (!response.ok) throw new Error("Failed to fetch Google reviews");
        const data = await response.json();
        if (data.success && Array.isArray(data.result)) {
          setReviews(data.result);
        } else {
          setReviews([]);
        }
      } catch (error) {
        console.error("Error fetching Google reviews:", error);
        setReviews([]);
      }
    };
    fetchGoogleReviews();
  }, []);

  const averageRating = useMemo(() => {
    if (!reviews.length) return 0;
    const total = reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0);
    return Number((total / reviews.length).toFixed(1));
  }, [reviews]);

  useEffect(() => {
    if (reviews.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev >= reviews.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  const nextReview = () => setCurrentReview((prev) => (prev >= reviews.length - 1 ? 0 : prev + 1));
  const previousReview = () => setCurrentReview((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  const getInitial = (name: string) => (name ? name.charAt(0).toUpperCase() : "G");

  const renderStars = (rating: number) =>
    [1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={16}
        className={star <= rating ? "fill-brand-accent text-brand-accent" : "text-[rgba(16,35,33,0.2)] dark:text-[rgba(234,243,241,0.2)]"}
      />
    ));

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
  };

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-brand-bg text-brand-text font-poppins overflow-x-hidden"
    >
      {/* ============================================================
          HERO
      ============================================================ */}
      <section
        className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        onMouseMove={(e) => {
          if (reduceMotion) return;
          const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
          setMouse({
            x: (e.clientX - rect.left - rect.width / 2) / rect.width,
            y: (e.clientY - rect.top - rect.height / 2) / rect.height,
          });
        }}
        onMouseLeave={() => setMouse({ x: 0, y: 0 })}
      >
        {/* soft hero glow */}
        <div className="absolute top-20 left-[-10%] w-[420px] h-[420px] rounded-full bg-[rgba(43,181,170,0.12)] blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-[-5%] w-[420px] h-[420px] rounded-full bg-[rgba(201,162,75,0.14)] blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left */}
          <motion.div variants={stagger} initial="hidden" animate="show" className="relative z-10">
            <motion.span variants={reveal} className="section-kicker">
              <Sparkles size={14} className="text-brand-accent" />
              Handcrafted • Personal • Timeless
            </motion.span>

            <motion.h1
              variants={reveal}
              className="mt-6 font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-bold leading-[1.08] tracking-tight text-brand-text"
            >
              Memories,{" "}
              <span className="relative inline-block text-brand-primary">
                preserved
                <span className="absolute left-0 -bottom-1 w-full h-[6px] bg-[rgba(201,162,75,0.28)] -z-10 rounded-full" />
              </span>
              <br />
              in <span className="italic text-brand-accent">resin</span>.
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-6 text-base sm:text-lg text-brand-muted leading-relaxed max-w-xl"
            >
              Bespoke resin art that captures your most cherished moments — from wedding flowers
              to names and milestones — poured by hand, made to last forever.
            </motion.p>

            <motion.div variants={reveal} className="mt-9 flex flex-wrap items-center gap-4">
              <button onClick={() => navigate("/products")} className="btn-primary">
                Explore Collection
                <ArrowRight size={18} />
              </button>
              <LiquidButton href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" variant="outline">
                Order Custom
              </LiquidButton>
            </motion.div>

            <motion.div variants={reveal} className="mt-10 flex flex-wrap items-center gap-6 text-sm text-brand-muted">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[rgba(201,162,75,0.14)] flex items-center justify-center text-brand-accent">
                  <Heart size={15} />
                </span>
                <span>Made with love</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[rgba(201,162,75,0.14)] flex items-center justify-center text-brand-accent">
                  <Gem size={15} />
                </span>
                <span>Premium finish</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[rgba(201,162,75,0.14)] flex items-center justify-center text-brand-accent">
                  <ShieldCheck size={15} />
                </span>
                <span>Trusted by customers</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="relative"
            style={{
              transform: reduceMotion ? undefined : `perspective(1200px) rotateY(${mouse.x * 6}deg) rotateX(${-mouse.y * 6}deg)`,
              transition: "transform 0.25s ease-out",
            }}
          >
            <div className="relative mx-auto w-full max-w-[560px] aspect-[5/5.2]">
              {/* decorative ring */}
              <div className="absolute inset-[8%] rounded-full border border-[rgba(201,162,75,0.25)]" />
              <div className="absolute inset-[16%] rounded-full border border-[rgba(43,181,170,0.15)]" />

              {heroImages.map((img, i) => (
                <motion.div
                  key={img.src + i}
                  className={`absolute ${img.cls}`}
                  animate={reduceMotion ? undefined : { y: [0, i % 2 === 0 ? -10 : 10, 0] }}
                  transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Suspense fallback={<div className={`${i % 2 === 0 ? "wavy-mask" : "wavy-mask-alt"} aspect-square bg-[var(--bg-alt)]`} />}>
                    <ResinReveal delay={0.15 + i * 0.12} origin={i % 2 === 0 ? "40% 45%" : "60% 50%"}>
                      <div className={`${i % 2 === 0 ? "wavy-mask" : "wavy-mask-alt"} aspect-square bg-[var(--surface-solid)] p-1.5 shadow-glass`}>
                        <img
                          src={img.src}
                          alt={img.alt}
                          className={`w-full h-full object-cover ${i % 2 === 0 ? "wavy-mask" : "wavy-mask-alt"}`}
                          loading={i === 0 ? "eager" : "lazy"}
                        />
                      </div>
                    </ResinReveal>
                  </Suspense>
                </motion.div>
              ))}

              {/* floating badge */}
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-2 sm:left-0 top-[42%] z-40 glass-card px-4 py-3 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-[rgba(201,162,75,0.16)] flex items-center justify-center text-brand-accent">
                  <Sparkles size={18} />
                </div>
                <div>
                  <p className="text-xs text-brand-muted">Each piece</p>
                  <p className="text-sm font-semibold text-brand-text font-playfair">One of a kind</p>
                </div>
              </motion.div>

              {/* gold shimmer particles */}
              {!reduceMotion && (
                <>
                  <span className="absolute top-[12%] right-[18%] w-2 h-2 rounded-full bg-brand-accent opacity-70 animate-pulse" />
                  <span className="absolute top-[55%] left-[6%] w-1.5 h-1.5 rounded-full bg-[#E3C275] opacity-70 animate-pulse" style={{ animationDelay: "1s" }} />
                  <span className="absolute bottom-[18%] right-[10%] w-2 h-2 rounded-full bg-brand-accent opacity-60 animate-pulse" style={{ animationDelay: "2s" }} />
                </>
              )}
            </div>

            <p className="text-center mt-4 font-script text-2xl text-brand-accent/90">
              made by hand, kept from the heart
            </p>
          </motion.div>
        </div>
      </section>
      <Suspense fallback={null}><LiquidDivider from="bg" to="bg" /></Suspense>

      {/* ============================================================
          CATEGORY CIRCLES
      ============================================================ */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={reveal} className="mb-10">
            <SectionHeading
              kicker="Browse by craft"
              title={<>Find your <span className="text-brand-primary italic">perfect</span> keepsake</>}
              description="Explore our signature resin creations — each one handcrafted to hold a story."
            />
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {categoryItems.map((cat, idx) => (
              <motion.button
                key={cat.name}
                variants={reveal}
                onClick={() => navigate(`/products?category=${encodeURIComponent(cat.category)}`)}
                className="group flex flex-col items-center gap-4 focus:outline-none"
              >
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full p-[3px] bg-gradient-to-br from-brand-accent/70 via-brand-primary/30 to-brand-accent/70 transition-transform duration-400 group-hover:scale-105">
                  <Suspense fallback={<div className="w-full h-full rounded-full bg-[var(--bg-alt)]" />}>
                    <ResinReveal delay={idx * 0.08} origin="50% 55%" className="w-full h-full rounded-full">
                      <div className="w-full h-full rounded-full overflow-hidden bg-[var(--surface-solid)] border-2 border-[var(--bg)]">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                    </ResinReveal>
                  </Suspense>
                  <div className="absolute inset-0 rounded-full ring-0 ring-brand-accent/0 group-hover:ring-4 group-hover:ring-brand-accent/15 transition-all duration-300 pointer-events-none" />
                </div>
                <span className="text-sm sm:text-base font-medium text-brand-text group-hover:text-brand-primary transition-colors text-center leading-snug">
                  {cat.name}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ============================================================
          FEATURED PRODUCTS
      ============================================================ */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2">
          <SectionHeading
            align="left"
            kicker="Curated for you"
            title={<>Pieces people <span className="text-brand-primary italic">love</span></>}
            description="Our most loved resin creations, handcrafted to make every moment unforgettable."
          />
        </div>
        <div className="mt-8">
          <TrendingProducts />
        </div>
        <div className="flex justify-center mt-10 px-4">
          <button onClick={() => navigate("/products")} className="btn-outline">
            View full collection
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <Suspense fallback={null}><LiquidDivider from="bg" to="bg" /></Suspense>

      {/* ============================================================
          WHY CHOOSE AARAKSHA
      ============================================================ */}
      <motion.section
        id="about"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={reveal}>
            <SectionHeading
              kicker="Why Aaraksha"
              title={<>Crafted with care, <span className="text-brand-primary italic">kept forever</span></>}
              description="More than decor — each piece is a personal story, preserved in crystal-clear resin with a luxurious finish."
            />
          </motion.div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: Heart,
                title: "Handcrafted with love",
                desc: "Every piece is poured, detailed and finished by hand — no two creations are ever the same.",
              },
              {
                icon: Gem,
                title: "Premium resin & finish",
                desc: "Crystal-clear, high-quality resin with gold accents for a luxurious, long-lasting keepsake.",
              },
              {
                icon: ShieldCheck,
                title: "Made to last",
                desc: "Carefully cured and sealed to preserve your memories beautifully for years to come.",
              },
            ].map((item) => (
              <motion.div key={item.title} variants={reveal}>
                <GlassCard className="p-8 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-[rgba(201,162,75,0.12)] border border-[rgba(201,162,75,0.25)] flex items-center justify-center text-brand-accent mb-6">
                    <item.icon size={26} strokeWidth={1.6} />
                  </div>
                  <h3 className="font-playfair text-2xl font-semibold text-brand-text mb-3">{item.title}</h3>
                  <p className="text-brand-muted leading-relaxed">{item.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <Suspense fallback={null}><LiquidDivider from="bg" to="bgAlt" /></Suspense>

      {/* ============================================================
          PROCESS / POUR & CURE STORY
      ============================================================ */}
      <Suspense fallback={<div id="process" className="py-20 bg-[var(--bg-alt)]/60" />}>
        <ResinPourStory />
      </Suspense>

      <Suspense fallback={null}><LiquidDivider from="bgAlt" to="bg" flip /></Suspense>

      {/* ============================================================
          FLOWER PRESERVATION BEFORE/AFTER
      ============================================================ */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={reveal}>
            <SectionHeading
              align="left"
              kicker="Flower preservation"
              title={<>Your bouquet, <span className="text-brand-primary italic">forever</span> in bloom</>}
              description="Don't let your special flowers fade. We preserve them in crystal-clear resin so you can hold onto the moment — beautifully, for a lifetime."
            />
            <ul className="mt-8 space-y-4">
              {[
                "Wedding & bridal bouquets preserved with care",
                "Custom shapes, frames, clocks and keepsakes",
                "Premium, crystal-clear resin that lasts",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-brand-muted">
                  <span className="mt-1 w-5 h-5 rounded-full bg-[rgba(201,162,75,0.16)] border border-[rgba(201,162,75,0.35)] flex items-center justify-center shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-9 inline-flex">
              Preserve my flowers
              <ArrowRight size={18} />
            </a>
          </motion.div>

          <motion.div variants={reveal}>
            <GlassCard className="p-3 sm:p-4" hover={false}>
              <div className="relative w-full aspect-[4/5] sm:aspect-[5/4] overflow-hidden rounded-[18px] select-none">
                {/* After (base) */}
                <img
                  src="/Photo.png"
                  alt="Preserved flowers in resin (after)"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full text-xs font-semibold bg-[rgba(15,91,87,0.82)] text-[#F7F4EE] border border-[rgba(227,194,117,0.35)]">
                  After — preserved
                </div>

                {/* Before (clipped) */}
                <div className="absolute inset-0 overflow-hidden" style={{ width: `${beforeAfter}%` }}>
                  <img
                    src="/Media.jpg"
                    alt="Fresh flowers before preservation"
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    style={{ width: `${10000 / beforeAfter}%` }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[rgba(16,35,33,0.08)]" />
                  <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-full text-xs font-semibold bg-[rgba(247,244,238,0.92)] text-[#102321] border border-[rgba(201,162,75,0.35)]">
                    Before
                  </div>
                </div>

                {/* Handle */}
                <div className="absolute top-0 bottom-0 z-30" style={{ left: `${beforeAfter}%` }}>
                  <div className="absolute top-0 bottom-0 -translate-x-1/2 w-[3px] bg-[#F7F4EE] shadow-[0_0_0_1px_rgba(201,162,75,0.6)]" />
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#F7F4EE] border-2 border-brand-accent shadow-lg flex items-center justify-center text-brand-primary">
                    <div className="flex items-center gap-0.5">
                      <ChevronLeft size={14} />
                      <ChevronRight size={14} />
                    </div>
                  </div>
                </div>

                {/* Range input */}
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={beforeAfter}
                  onChange={(e) => setBeforeAfter(Number(e.target.value))}
                  aria-label="Compare before and after"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
                />
              </div>
              <p className="text-center text-xs text-brand-muted mt-3">Drag to compare before & after</p>
            </GlassCard>
          </motion.div>
        </div>
      </motion.section>
      <Suspense fallback={null}><LiquidDivider from="bg" to="bgAlt" /></Suspense>

      {/* ============================================================
          TESTIMONIALS
      ============================================================ */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-alt)]/60"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={reveal} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <SectionHeading
              align="left"
              kicker="Kind words"
              title={<>Loved by our <span className="text-brand-primary italic">customers</span></>}
              description="Real stories from people who trusted Aaraksha to preserve their special moments."
            />
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={previousReview}
                aria-label="Previous review"
                className="w-11 h-11 rounded-full border border-[var(--border)] bg-[var(--surface)] text-brand-text hover:border-[var(--accent)] hover:text-brand-primary transition-all flex items-center justify-center"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextReview}
                aria-label="Next review"
                className="w-11 h-11 rounded-full border border-[var(--border)] bg-[var(--surface)] text-brand-text hover:border-[var(--accent)] hover:text-brand-primary transition-all flex items-center justify-center"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>

          <motion.div variants={reveal} className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">{renderStars(Math.round(averageRating || 5))}</div>
              <span className="text-sm font-semibold text-brand-text">{averageRating ? averageRating.toFixed(1) : "5.0"}</span>
            </div>
            <a
              href={GOOGLE_BUSINESS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-brand-primary hover:text-brand-accent transition-colors underline decoration-[rgba(201,162,75,0.5)] underline-offset-4"
            >
              View on Google
            </a>
          </motion.div>

          <motion.div variants={reveal} className="mt-10">
            {reviews.length > 0 ? (
              <div className="overflow-hidden">
                <motion.div
                  className="flex"
                  animate={{ x: `-${currentReview * (100 / Math.min(3, Math.max(1, reviews.length)))}%` }}
                  transition={{ type: "spring", stiffness: 90, damping: 20 }}
                >
                  {reviews.map((review) => (
                    <div key={review._id} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-2.5">
                      <GlassCard className="p-7 h-full min-h-[260px] flex flex-col">
                        <Quote size={28} className="text-brand-accent/50 mb-4" />
                        <div className="flex items-center gap-1 mb-4">{renderStars(review.rating)}</div>
                        <p className="text-brand-muted leading-relaxed text-sm sm:text-[15px] flex-grow line-clamp-5">
                          {review.text || "Amazing experience with Aaraksha Resin Art!"}
                        </p>
                        <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[linear-gradient(135deg,#0F5B57,#C9A24B)] flex items-center justify-center text-white font-semibold text-sm shrink-0">
                            {getInitial(review.reviewerName)}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-brand-text text-sm truncate">
                              {review.reviewerName || "Google Customer"}
                            </p>
                            <p className="text-xs text-brand-muted">Verified Google review</p>
                          </div>
                        </div>
                      </GlassCard>
                    </div>
                  ))}
                </motion.div>
                <div className="flex justify-center gap-2 mt-6">
                  {reviews.map((r, i) => (
                    <button
                      key={r._id}
                      onClick={() => setCurrentReview(i)}
                      aria-label={`Go to review ${i + 1}`}
                      className={`h-2 rounded-full transition-all ${i === currentReview ? "w-6 bg-brand-accent" : "w-2 bg-[rgba(16,35,33,0.2)] dark:bg-[rgba(234,243,241,0.2)]"}`}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: "Happy Customer", text: "Absolutely beautiful work! The resin frame preserved my flowers perfectly. It looks even better in person.", rating: 5 },
                  { name: "Happy Customer", text: "Such a thoughtful, handcrafted gift. The detailing and finish are premium — everyone loved it!", rating: 5 },
                  { name: "Happy Customer", text: "Ordered a custom nameplate and it turned out stunning. Great communication and lovely packaging.", rating: 5 },
                ].map((t, i) => (
                  <GlassCard key={i} className="p-7">
                    <Quote size={28} className="text-brand-accent/50 mb-4" />
                    <div className="flex items-center gap-1 mb-4">{renderStars(t.rating)}</div>
                    <p className="text-brand-muted leading-relaxed text-sm">{t.text}</p>
                    <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[linear-gradient(135deg,#0F5B57,#C9A24B)] flex items-center justify-center text-white font-semibold text-sm">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-brand-text text-sm">{t.name}</p>
                        <p className="text-xs text-brand-muted">Aaraksha customer</p>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </motion.section>
      <Suspense fallback={null}><LiquidDivider from="bgAlt" to="bg" flip /></Suspense>

      {/* ============================================================
          INSTAGRAM STRIP
      ============================================================ */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={reveal} className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
            <SectionHeading
              align="left"
              kicker="@aaraksha_resin__art"
              title={<>Follow the <span className="text-brand-primary italic">artistry</span></>}
              description="A glimpse of our latest creations, behind-the-scenes pours, and happy customer moments."
            />
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline shrink-0"
            >
              <Instagram size={18} />
              Follow on Instagram
            </a>
          </motion.div>

          <motion.div variants={reveal} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: "/logo1.jpg", alt: "Aaraksha resin art on Instagram" },
              { src: "/banner.png", alt: "Resin art creation" },
              { src: "/mahakumbh.jpg", alt: "Custom resin coaster" },
              { src: "/gbkeychains.jpg", alt: "Resin keychain collection" },
            ].map((img, i) => (
              <a
                key={i}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--bg-alt)]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(16,35,33,0.55)] via-[rgba(16,35,33,0.05)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span className="text-sm font-medium">View on Instagram</span>
                  <Instagram size={18} />
                </div>
              </a>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <Suspense fallback={null}><LiquidDivider from="bg" to="bg" /></Suspense>

      {/* ============================================================
          FINAL CTA
      ============================================================ */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20"
      >
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[32px] px-6 sm:px-10 lg:px-16 py-14 sm:py-16 bg-[linear-gradient(135deg,#0F5B57_0%,#1a7a74_35%,#C9A24B_100%)] text-[#F7F4EE] shadow-glass-hover">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.35) 0, transparent 35%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.25) 0, transparent 35%)" }} />
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[rgba(255,255,255,0.10)] blur-2xl" />
          <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-[rgba(16,35,33,0.18)] blur-2xl" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-[rgba(247,244,238,0.14)] border border-[rgba(247,244,238,0.25)] mb-5">
                <Sparkles size={14} />
                Let’s create something personal
              </span>
              <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                Have a memory worth preserving?
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[rgba(247,244,238,0.88)] max-w-xl leading-relaxed">
                Tell us your story and we’ll craft a one-of-a-kind resin piece made just for you.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <LiquidButton
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="gold"
                className="!bg-[#F7F4EE] !text-[#0F5B57] !shadow-lg hover:!bg-white"
              >
                <MessageCircleHeart size={20} />
                Chat on WhatsApp
              </LiquidButton>
              <button
                onClick={() => navigate("/products")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold border border-[rgba(247,244,238,0.45)] text-[#F7F4EE] hover:bg-[rgba(247,244,238,0.10)] transition-all duration-300"
              >
                Browse Collection
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default Home;
