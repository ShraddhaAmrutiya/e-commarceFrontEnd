import { FC, useState } from "react";
import { motion } from "framer-motion";
import { Product } from "../models/Product";
import { Link } from "react-router-dom";
import BASE_URL from "../config/apiconfig";
import { useTranslation } from "react-i18next";
import { MessageCircle, Eye } from "lucide-react";
import { formatProductName } from "../utils/formatters";
import EnquiryModal from "./EnquiryModal";
import ResinReveal from "./resin/ResinReveal";

const ProductCard: FC<Product> = (product) => {
  const { _id, images, title, category, description } = product;
  const { t } = useTranslation();
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const imageUrl =
    Array.isArray(images) && images[0]
      ? images[0].startsWith("http")
        ? images[0]
        : `${BASE_URL}${images[0]}`
      : null;

  const handleEnquiry = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsEnquiryOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="h-full"
    >
      <Link to={`/products/${_id}`} className="block h-full group">
        <div className="glass-card h-full flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glass-hover">
          {/* Image */}
          <div className="relative p-3 pb-0">
            <ResinReveal className="wavy-mask" origin="50% 40%">
              <div className="relative aspect-square overflow-hidden bg-[var(--bg-alt)] wavy-mask shine-sweep">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-brand-muted">
                    <p className="font-medium text-sm">{t("noImageAvailable")}</p>
                  </div>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(16,35,33,0.35)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                {/* Quick view */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[rgba(247,244,238,0.92)] text-[#102321] shadow-md">
                    <Eye size={14} /> Quick view
                  </span>
                </div>
              </div>
            </ResinReveal>

            {/* Badges */}
            <div className="absolute top-6 left-6 flex flex-col gap-2 z-10">
              {category && (
                <span className="inline-flex px-3 py-1 rounded-full text-[10px] font-semibold tracking-wide uppercase bg-[rgba(247,244,238,0.92)] text-[#0F5B57] border border-[rgba(201,162,75,0.35)] shadow-sm">
                  {typeof category === "object" ? (category as any).name : category}
                </span>
              )}
            </div>
            <div className="absolute top-6 right-6 z-10">
              <span className="inline-flex px-3 py-1 rounded-full text-[10px] font-semibold tracking-wide uppercase bg-[rgba(15,91,87,0.88)] text-[#F7F4EE] border border-[rgba(227,194,117,0.35)] shadow-sm">
                Customizable
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="p-5 sm:p-6 flex flex-col flex-grow">
            <h3
              className="font-playfair text-xl font-semibold text-brand-text leading-snug line-clamp-2 group-hover:text-brand-primary transition-colors duration-300"
              title={title}
            >
              {formatProductName(title)}
            </h3>
            <p className="mt-2 text-sm text-brand-muted line-clamp-2 min-h-[2.5rem]">
              {description || "Handcrafted resin art, made to preserve your special moments."}
            </p>

            <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center gap-3">
              <button
                onClick={handleEnquiry}
                className="flex-1 btn-primary !py-2.5 !px-4 text-sm"
                aria-label="Enquire on WhatsApp"
              >
                <MessageCircle size={16} />
                Enquire on WhatsApp
              </button>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border)] text-brand-muted group-hover:text-brand-primary group-hover:border-[var(--accent)] transition-colors">
                <Eye size={17} />
              </span>
            </div>
          </div>
        </div>
      </Link>

      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        productName={title}
        productImage={imageUrl || undefined}
        productUrl={`${window.location.origin}/products/${_id}`}
      />
    </motion.div>
  );
};

export default ProductCard;
