import { FC, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Moon, Sun, User, ShoppingBag } from "lucide-react";
import { useAppSelector, useAppDispatch } from "../redux/hooks";
import { updateModal } from "../redux/features/authSlice";
import { toggleTheme } from "../redux/features/themeSlice";
import { fetchWishlistItems } from "../redux/features/WishlistSlice";
import CustomPopup from "./CustomPopup";
import axiosInstance from "../utils/axiosInstance";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";
import { motion, AnimatePresence } from "framer-motion";

const WHATSAPP_ORDER_URL =
  "https://wa.me/919033094705?text=Hi%20Aaraksha%20Resin%20Art%2C%20I%20would%20like%20to%20place%20a%20custom%20order.";

const Navbar: FC = () => {
  const { t } = useTranslation();
  const [authMenuOpen, setAuthMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const authMenuRef = useRef<HTMLDivElement>(null);

  const dispatch = useAppDispatch();
  const isDark = useAppSelector((state) => state.themeReducer.isDark);
  const userId: string =
    useAppSelector((state) => state.authReducer.userId) ||
    localStorage.getItem("userId") ||
    "";
  const userName = useAppSelector((state) => state.authReducer.userName);
  const Role =
    useAppSelector((state) => state.authReducer.Role) || localStorage.getItem("role");

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    localStorage.setItem("language", "en");
    axiosInstance.defaults.headers.common["Accept-Language"] = "en";
    i18n.changeLanguage("en");
  }, []);

  useEffect(() => {
    if (userId) dispatch(fetchWishlistItems());
  }, [dispatch, userId]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setAuthMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (authMenuRef.current && !authMenuRef.current.contains(e.target as Node)) {
        setAuthMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Collection", to: "/products" },
    { label: "Process", to: "/#process" },
    { label: "About", to: "/#about" },
    { label: "Contact", to: "/#contact" },
  ];

  const handleNavClick = (to: string) => {
    if (to.startsWith("/#")) {
      const id = to.replace("/#", "");
      if (location.pathname !== "/") {
        window.location.href = to;
        return;
      }
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4">
      <div
        className={`mx-auto max-w-7xl glass-pill rounded-full transition-all duration-300 ${
          scrolled ? "shadow-glass-hover" : "shadow-glass"
        }`}
      >
        <div className="px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative overflow-hidden rounded-full w-10 h-10 sm:w-11 sm:h-11 border border-[var(--border)] bg-[var(--surface-solid)]">
              <img
                src="/logo1.jpg"
                alt="Aaraksha Resin Art logo"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="leading-none">
              <span className="block text-lg sm:text-xl font-playfair font-bold text-brand-text tracking-tight">
                Aaraksha
              </span>
              <span className="hidden sm:block text-[10px] tracking-[0.22em] uppercase text-brand-muted mt-0.5">
                Resin Art
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) =>
              link.to.startsWith("/#") ? (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.to)}
                  className="text-sm font-medium text-brand-muted hover:text-brand-primary transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-brand-accent hover:after:w-full after:transition-all"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`text-sm font-medium transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-brand-accent after:transition-all ${
                    location.pathname === link.to
                      ? "text-brand-primary after:w-full"
                      : "text-brand-muted hover:text-brand-primary after:w-0 hover:after:w-full"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
            {(Role === "admin" || Role === "seller") && (
              <>
                <Link to="/addcategory" className="text-sm font-medium text-brand-muted hover:text-brand-primary transition-colors">
                  Categories
                </Link>
                <Link to="/Addproduct" className="text-sm font-medium text-brand-muted hover:text-brand-primary transition-colors">
                  + Product
                </Link>
              </>
            )}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              to="/products"
              className="hidden md:inline-flex p-2.5 text-brand-muted hover:text-brand-primary transition-colors rounded-full hover:bg-[rgba(201,162,75,0.08)]"
              aria-label="Browse collection"
              title="Collection"
            >
              <ShoppingBag size={19} />
            </Link>

            <button
              onClick={() => dispatch(toggleTheme())}
              className="p-2.5 text-brand-muted hover:text-brand-primary transition-colors rounded-full hover:bg-[rgba(201,162,75,0.08)]"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Light mode" : "Dark mode"}
            >
              {isDark ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <div className="relative hidden md:block" ref={authMenuRef}>
              {userName ? (
                <div className="px-2">
                  <CustomPopup />
                </div>
              ) : (
                <button
                  onClick={() => setAuthMenuOpen(!authMenuOpen)}
                  className="p-2.5 text-brand-muted hover:text-brand-primary transition-colors rounded-full hover:bg-[rgba(201,162,75,0.08)]"
                  aria-label="Account"
                >
                  <User size={19} />
                </button>
              )}

              <AnimatePresence>
                {!userName && authMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-48 glass-card p-2"
                  >
                    <button
                      onClick={() => {
                        dispatch(updateModal(true));
                        setAuthMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-brand-text hover:bg-[rgba(201,162,75,0.10)] rounded-xl transition-colors"
                    >
                      {t("loginCommon")}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href={WHATSAPP_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex btn-gold !px-5 !py-2.5 text-sm ml-1"
            >
              Custom Order
            </a>

            <button
              className="lg:hidden p-2.5 text-brand-muted hover:text-brand-primary transition-colors rounded-full hover:bg-[rgba(201,162,75,0.08)]"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 w-[84%] max-w-sm h-full z-50 p-5 sm:p-6 flex flex-col"
              style={{
                background: "var(--bg)",
                borderLeft: "1px solid var(--border)",
                boxShadow: "var(--shadow)",
              }}
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-playfair text-xl font-bold text-brand-text">Aaraksha</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2.5 rounded-full text-brand-muted hover:text-brand-primary hover:bg-[rgba(201,162,75,0.08)]"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-5 font-poppins">
                {navLinks.map((link) =>
                  link.to.startsWith("/#") ? (
                    <button
                      key={link.label}
                      onClick={() => handleNavClick(link.to)}
                      className="text-left text-[17px] text-brand-text hover:text-brand-primary transition-colors"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      key={link.label}
                      to={link.to}
                      className="text-[17px] text-brand-text hover:text-brand-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  )
                )}

                {(Role === "admin" || Role === "seller") && (
                  <>
                    <div className="h-px bg-[var(--border)] my-1" />
                    <Link to="/addcategory" className="text-[16px] text-brand-muted hover:text-brand-primary">
                      Add Category
                    </Link>
                    <Link to="/Addproduct" className="text-[16px] text-brand-muted hover:text-brand-primary">
                      + {t("addProduct")}
                    </Link>
                  </>
                )}

                <div className="h-px bg-[var(--border)] my-2" />

                {userName ? (
                  <div className="mt-2">
                    <CustomPopup />
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      dispatch(updateModal(true));
                      setIsMobileMenuOpen(false);
                    }}
                    className="btn-outline w-full justify-center"
                  >
                    {t("loginCommon")}
                  </button>
                )}

                <a
                  href={WHATSAPP_ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full justify-center mt-2"
                >
                  Custom Order
                </a>
              </div>

              <p className="mt-auto pt-10 text-xs text-brand-muted">
                Handcrafted resin art, made with love.
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
