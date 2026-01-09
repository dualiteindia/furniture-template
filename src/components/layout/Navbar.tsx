import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { cn } from "../../lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 px-6 md:px-12 flex justify-between items-center transition-all duration-500 ease-in-out",
          isScrolled
            ? "bg-nordic-bg/85 backdrop-blur-md py-4 shadow-sm border-b border-black/5"
            : "bg-transparent py-8"
        )}
      >
        <Link
          to="/"
          className="text-2xl font-medium tracking-tight z-50 relative"
        >
          NORDEN
        </Link>

        {/* Desktop Navigation - Removed Home Link */}
        <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-widest font-medium text-nordic-text/80">
          <Link to="/about" className="hover:text-black transition-colors">
            About
          </Link>
          <Link to="/collection" className="hover:text-black transition-colors">
            Collection
          </Link>
          <Link to="/clients" className="hover:text-black transition-colors">
            Clients
          </Link>
          <Link to="/contact" className="hover:text-black transition-colors">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          name="mobile-menu-toggle"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-nordic-bg pt-32 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 text-xl font-light">
              {/* Removed Home Link */}
              <Link to="/about" className="border-b border-black/10 pb-4">
                About
              </Link>
              <Link to="/collection" className="border-b border-black/10 pb-4">
                Collection
              </Link>
              <Link to="/clients" className="border-b border-black/10 pb-4">
                Clients
              </Link>
              <Link to="/contact" className="border-b border-black/10 pb-4">
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

