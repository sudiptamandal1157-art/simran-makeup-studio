import React, { useState, useEffect } from "react";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingElements() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed z-50 pointer-events-none inset-0 flex flex-col justify-end p-4 md:p-6">
      <div className="relative w-full h-full pointer-events-none">
        
        {/* Call Button (Bottom Left) */}
        <div className="absolute bottom-0 left-0 pointer-events-auto">
          <Button 
            className="rounded-full w-14 h-14 bg-primary hover:bg-primary/90 shadow-lg text-white"
            onClick={() => window.open("tel:+919876543210")}
            aria-label="Call Us"
          >
            <Phone className="w-6 h-6" />
          </Button>
        </div>

        {/* Right side controls (WhatsApp & Scroll Top) */}
        <div className="absolute bottom-0 right-0 flex flex-col gap-4 pointer-events-auto items-end">
          
          {/* Scroll to Top */}
          <AnimatePresence>
            {showScroll && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 20 }}
              >
                <Button 
                  variant="outline"
                  className="rounded-full w-12 h-12 bg-background/80 backdrop-blur-sm border-border shadow-md text-foreground hover:bg-card"
                  onClick={scrollToTop}
                  aria-label="Scroll to top"
                >
                  <ArrowUp className="w-5 h-5" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* WhatsApp Button */}
          <Button 
            className="rounded-full w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] shadow-lg text-white"
            onClick={() => window.open("https://wa.me/919876543210", "_blank")}
            aria-label="WhatsApp Us"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}
