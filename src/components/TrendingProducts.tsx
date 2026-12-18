import { useAppSelector } from "../redux/hooks";
import ProductCard from "./ProductCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const TrendingProducts = () => {
  const featuredProducts = useAppSelector((state) => state.productReducer.featuredProducts);

  if (!featuredProducts || featuredProducts.length === 0) return null;

  return (
    <div className="relative z-10 font-poppins">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-end mb-6 gap-3">
          <button
            className="swiper-button-prev-custom w-11 h-11 flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-brand-muted hover:text-brand-primary hover:border-[var(--accent)] transition-all active:scale-95"
            aria-label="Previous products"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            className="swiper-button-next-custom w-11 h-11 flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-brand-muted hover:text-brand-primary hover:border-[var(--accent)] transition-all active:scale-95"
            aria-label="Next products"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <Swiper
          spaceBetween={24}
          loop={featuredProducts.length > 3}
          autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{
            clickable: true,
            el: ".swiper-pagination-custom",
          }}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 16 },
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
            1280: { slidesPerView: 4, spaceBetween: 24 },
          }}
          modules={[Autoplay, Pagination, Navigation]}
          className="!pb-12"
        >
          {featuredProducts.map((product, index) => (
            <SwiperSlide key={product._id || index} className="h-auto">
              <div className="h-full py-1">
                <ProductCard {...product} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="swiper-pagination-custom flex justify-center mt-2 gap-1"></div>
      </div>
    </div>
  );
};

export default TrendingProducts;
