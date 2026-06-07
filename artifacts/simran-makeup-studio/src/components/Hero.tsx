import React from "react";
import { motion } from "framer-motion";
import { Star, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/60 dark:bg-background/80 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />
        <img 
          src="/images/hero-bg.png" 
          alt="Simran Makeup Studio Luxury Interior" 
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
      </div>

      <div className="container relative z-20 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center space-y-6 max-w-4xl"
        >
          <div className="flex items-center space-x-3 mb-2">
            <Badge variant="secondary" className="px-3 py-1 bg-background/80 backdrop-blur-sm border-primary/20 text-foreground font-medium rounded-full">
              <Star className="w-3.5 h-3.5 text-secondary mr-1 fill-secondary" />
              5.0 ★★★★★ (77 Reviews)
            </Badge>
            <Badge variant="outline" className="px-3 py-1 bg-background/80 backdrop-blur-sm border-primary/20 text-foreground font-medium rounded-full">
              Open 24 Hours
            </Badge>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-foreground drop-shadow-sm leading-tight">
            Transform Your Beauty with <span className="text-primary italic">Simran Makeup Studio</span>
          </h1>
          
          <p className="text-lg md:text-xl text-foreground/90 max-w-2xl font-light tracking-wide">
            Professional Makeup · Bridal Makeover · Hair Styling · Beauty Services
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-8">
            <Button 
              size="lg" 
              className="rounded-full px-8 py-6 text-base shadow-xl hover:shadow-primary/20 bg-primary hover:bg-primary/90 text-primary-foreground min-w-[200px]"
              onClick={() => scrollTo("#book")}
            >
              <Calendar className="mr-2 h-5 w-5" />
              Book Appointment
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="rounded-full px-8 py-6 text-base bg-background/50 backdrop-blur-sm border-border hover:bg-background/80 min-w-[200px]"
              onClick={() => window.open("tel:+919876543210")}
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Decorative gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 dark:bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0" />
    </section>
  );
}
