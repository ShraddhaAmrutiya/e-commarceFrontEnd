import { FC, useEffect, useRef, useState } from "react";
import { useAppSelector, useAppDispatch } from "../redux/hooks";
import { useSearchParams } from "react-router-dom";
import { addProducts } from "../redux/features/productSlice";
import ProductCard from "../components/ProductCard";
import ProductCardSkeleton from "../components/ProductCardSkeleton";
import { Product } from "../models/Product";
import BASE_URL from "../config/apiconfig";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";

const AllProducts: FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();

  const [currentProducts, setCurrentProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(() => searchParams.get("category") || "all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const hasFetchedRef = useRef(false);
  const didMountRef = useRef(false);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [selectedCategory]);

  const allProducts = useAppSelector((state) => state.productReducer.allProducts || []);

  const getCreationTimeFromId = (id: string) => {
    return new Date(parseInt(id.substring(0, 8), 16) * 1000);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      const language = localStorage.getItem("language") || "en";
      setLoading(true);
      try {
        const response = await fetch(`${BASE_URL}/products/all`, {
          headers: {
            Authorization: `Bearer YOUR_TOKEN_HERE`,
            Accept: "application/json",
            "Accept-Language": language,
          },
        });

        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

        const data = await response.json();

        if (!data.categories || !Array.isArray(data.categories)) {
          throw new Error("Invalid API response format");
        }

        const fetchedProducts = data.categories.flatMap((cat: { category: string; products: Product[] }) =>
          (cat.products || []).map((product) => {
            const imageUrl =
              Array.isArray(product.images) && product.images.length > 0
                ? `${BASE_URL}${product.images[0]}`
                : `${BASE_URL}/uploads/default-image.jpg`;

            return {
              ...product,
              image: imageUrl,
              category: cat.category,
            };
          }),
        );

        fetchedProducts.sort((a: Product, b: Product) => {
          const dateA = a.createdAt ? new Date(a.createdAt).getTime() : getCreationTimeFromId(a._id).getTime();
          const dateB = b.createdAt ? new Date(b.createdAt).getTime() : getCreationTimeFromId(b._id).getTime();
          return dateB - dateA;
        });

        const uniqueCategories: string[] = Array.from(
          new Set(fetchedProducts.map((p: Product) => String(p.category))),
        ).filter((c) => c !== "") as string[];

        setCategories(uniqueCategories);
        dispatch(addProducts(fetchedProducts));
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      fetchProducts();
    }
  }, [dispatch]);

  useEffect(() => {
    let filteredProducts = [...allProducts];

    if (selectedCategory !== "all") {
      const sel = selectedCategory.toLowerCase();
      filteredProducts = filteredProducts.filter((p) => String(p.category || "").toLowerCase() === sel);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      filteredProducts = filteredProducts.filter((p) =>
        (p.title || "").toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q) ||
        String(p.category || "").toLowerCase().includes(q)
      );
    }

    const sortedByDate = [...filteredProducts].sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : getCreationTimeFromId(a._id).getTime();
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : getCreationTimeFromId(b._id).getTime();
      return dateB - dateA;
    });

    setCurrentProducts(sortedByDate);
  }, [allProducts, selectedCategory, search]);

  const showGrouped = selectedCategory === "all" && !search.trim();
  const groupedProducts = categories
    .map((cat) => ({
      category: cat,
      items: currentProducts.filter((p) => String(p.category || "").toLowerCase() === cat.toLowerCase()),
    }))
    .filter((g) => g.items.length > 0);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-brand-bg font-poppins">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <span className="section-kicker mb-4">
            <SlidersHorizontal size={14} />
            The Collection
          </span>
          <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-brand-text tracking-tight mt-3">
            Handcrafted <span className="text-brand-primary italic">resin</span> creations
          </h1>
          <p className="text-brand-muted mt-4 text-base sm:text-lg leading-relaxed">
            Discover one-of-a-kind pieces made to preserve your memories with elegance.
          </p>
        </div>

        {/* Sticky filter bar */}
        <div className="sticky top-[84px] sm:top-[96px] z-30 mb-10">
          <div className="glass-card p-3 sm:p-4 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-hide">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                  selectedCategory === "all"
                    ? "bg-brand-primary text-[#F7F4EE] border-brand-primary shadow-sm"
                    : "bg-transparent text-brand-muted border-[var(--border)] hover:border-[var(--accent)] hover:text-brand-text"
                }`}
              >
                {t("All Categories")}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                    selectedCategory === cat
                      ? "bg-brand-primary text-[#F7F4EE] border-brand-primary shadow-sm"
                      : "bg-transparent text-brand-muted border-[var(--border)] hover:border-[var(--accent)] hover:text-brand-text"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search creations..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[var(--bg-alt)] border border-[var(--border)] text-brand-text placeholder:text-brand-muted/70 focus:outline-none focus:ring-2 focus:ring-[rgba(201,162,75,0.35)] focus:border-[var(--accent)] transition-all text-sm"
              />
            </div>
          </div>
        </div>

        {/* Count */}
        {!loading && (
          <p className="text-sm text-brand-muted mb-6">
            Showing <span className="font-semibold text-brand-text">{currentProducts.length}</span> {currentProducts.length === 1 ? "piece" : "pieces"}
          </p>
        )}

        {/* Product Grid */}
        {loading ? (
          <div className="grid gap-6 sm:gap-7 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : currentProducts.length === 0 ? (
          <div className="glass-card flex flex-col items-center justify-center py-20 px-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[rgba(201,162,75,0.12)] flex items-center justify-center text-brand-accent mb-5">
              <Search size={28} />
            </div>
            <p className="text-2xl font-playfair font-semibold text-brand-text">No pieces found</p>
            <p className="text-brand-muted mt-2 max-w-md">
              Try a different category or search term — or message us for a custom creation.
            </p>
            <button
              onClick={() => { setSelectedCategory("all"); setSearch(""); }}
              className="btn-outline mt-6"
            >
              Clear filters
            </button>
          </div>
        ) : showGrouped ? (
          <div className="space-y-14">
            {groupedProducts.map((group) => (
              <section key={group.category}>
                <div className="flex items-end justify-between gap-4 mb-6">
                  <div>
                    <p className="section-kicker mb-2">Category</p>
                    <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-brand-text">
                      {group.category}
                    </h2>
                  </div>
                  <button
                    onClick={() => setSelectedCategory(group.category)}
                    className="text-sm font-medium text-brand-primary hover:text-brand-accent transition-colors"
                  >
                    View all
                  </button>
                </div>
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="grid gap-6 sm:gap-7 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                >
                  {group.items.map((product) => (
                    <ProductCard key={product._id} {...product} rating={product.rating ?? 0} images={product.images} />
                  ))}
                </motion.div>
              </section>
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid gap-6 sm:gap-7 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {currentProducts.map((product) => (
              <ProductCard key={product._id} {...product} rating={product.rating ?? 0} images={product.images} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AllProducts;
