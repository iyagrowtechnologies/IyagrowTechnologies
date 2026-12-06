import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { nav } from "../data/content.js";
import Button from "./Button.jsx";
import Logo from "./Logo.jsx";

const menuVariants = {
  hidden: { height: 0, opacity: 0 },
  show: {
    height: "auto",
    opacity: 1,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1], when: "beforeChildren", staggerChildren: 0.05 },
  },
  exit: { height: 0, opacity: 0, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } },
};

const linkVariants = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.25 } },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/70 bg-surface/90 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md"
          : "bg-bg/0"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <NavLink to="/" onClick={() => setOpen(false)}>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Logo variant="light" />
          </motion.div>
        </NavLink>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const isActive = pathname === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative py-1 text-sm font-semibold transition-colors ${
                  isActive ? "text-primary" : "text-text-secondary hover:text-primary"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button to="/contact" variant="primary">
            Discuss Your Project
          </Button>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-text hover:text-primary lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute"
              >
                <X size={24} />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute"
              >
                <Menu size={24} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="mobile-menu"
            variants={menuVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="overflow-hidden border-t border-border bg-surface lg:hidden"
          >
            <div className="px-6 pt-4 pb-8">
              <nav className="flex flex-col gap-1">
                {nav.map((item) => (
                  <motion.div key={item.to} variants={linkVariants}>
                    <NavLink
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `block rounded-xl px-3 py-3 text-base font-semibold transition-colors ${
                          isActive
                            ? "bg-primary-subtle text-primary"
                            : "text-text-secondary hover:bg-surface-hover hover:text-text"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
              <motion.div variants={linkVariants}>
                <Button
                  to="/contact"
                  variant="primary"
                  className="mt-5 w-full"
                  onClick={() => setOpen(false)}
                >
                  Discuss Your Project
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
