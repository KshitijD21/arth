"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ServicesMegamenu from "@/components/ServicesMegamenu";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", hasMegamenu: true },
  { name: "Industries", href: "/industries" },
  { name: "Clients", href: "/clients" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const scrollToSection = (href: string) => {
    if (href.startsWith("#")) {
      // If we're not on home page, navigate to home first
      if (pathname !== "/") {
        router.push(`/${href}`);
      } else {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
      setIsMobileMenuOpen(false);
    } else {
      // Navigate to page
      router.push(href);
      setIsMobileMenuOpen(false);
    }
  };

  const handleServicesClick = (
    e: React.MouseEvent,
    isMobile: boolean = false
  ) => {
    if (isMobile) {
      e.preventDefault();
      setIsMobileServicesOpen(!isMobileServicesOpen);
    } else {
      // On desktop, clicking navigates to services page
      router.push("/services");
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-[#7030A0]/10"
          : "bg-white/80 backdrop-blur-sm"
      )}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex-shrink-0"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="text-2xl font-bold text-[#181C20]"
            >
              <span className="text-[#7030A0]">Arth</span> Compliance
            </a>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="relative"
                onMouseEnter={() => link.hasMegamenu && setIsServicesOpen(true)}
                onMouseLeave={() =>
                  link.hasMegamenu && setIsServicesOpen(false)
                }
              >
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    if (link.hasMegamenu) {
                      handleServicesClick(e);
                    } else {
                      scrollToSection(link.href);
                    }
                  }}
                  className={cn(
                    "text-sm font-medium transition-colors relative group flex items-center gap-1",
                    pathname === link.href
                      ? "text-[#7030A0]"
                      : "text-gray-600 hover:text-[#7030A0]"
                  )}
                  aria-haspopup={link.hasMegamenu}
                  aria-expanded={link.hasMegamenu && isServicesOpen}
                >
                  {link.name}
                  {link.hasMegamenu && (
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 transition-transform",
                        isServicesOpen && "rotate-180"
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-0.5 bg-[#7030A0] transition-all duration-300",
                      pathname === link.href
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    )}
                  />
                </a>
              </motion.div>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="hidden md:block"
          >
            <Button
              onClick={() => router.push("/contact-us")}
              className="relative overflow-hidden group bg-[#7030A0] hover:bg-[#7030A0]/90"
            >
              <span className="relative z-10">Contact Us</span>
            </Button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#181C20] p-2 hover:bg-[#7030A0]/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Services Megamenu - Desktop only */}
        <div
          className="hidden md:block"
          onMouseEnter={() => setIsServicesOpen(true)}
          onMouseLeave={() => setIsServicesOpen(false)}
        >
          <ServicesMegamenu
            isOpen={isServicesOpen}
            onClose={() => setIsServicesOpen(false)}
          />
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-4">
                {navLinks.map((link) => (
                  <div key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.hasMegamenu) {
                          handleServicesClick(e, true);
                        } else {
                          e.preventDefault();
                          scrollToSection(link.href);
                        }
                      }}
                      className={cn(
                        "flex items-center justify-between px-4 py-2 text-base font-medium rounded-lg transition-colors",
                        pathname === link.href
                          ? "text-[#7030A0] bg-[#7030A0]/10"
                          : "text-gray-600 hover:text-[#7030A0] hover:bg-[#7030A0]/5"
                      )}
                    >
                      {link.name}
                      {link.hasMegamenu && (
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform",
                            isMobileServicesOpen && "rotate-180"
                          )}
                        />
                      )}
                    </a>

                    {/* Mobile Services Submenu */}
                    {link.hasMegamenu && isMobileServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2 ml-4 space-y-2"
                      >
                        <ServicesMegamenu
                          isOpen={isMobileServicesOpen}
                          onClose={() => {
                            setIsMobileServicesOpen(false);
                            setIsMobileMenuOpen(false);
                          }}
                        />
                      </motion.div>
                    )}
                  </div>
                ))}
                <div className="px-4 pt-2">
                  <Button
                    onClick={() => router.push("/contact-us")}
                    className="w-full bg-[#7030A0] hover:bg-[#7030A0]/90"
                  >
                    Contact Us
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
