import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Scissors, Droplets, Paintbrush } from "lucide-react";

const services = [
  {
    title: "Bridal Makeup",
    description: "Flawless, long-lasting luxury makeup for your most special day.",
    icon: <Sparkles className="w-5 h-5" />,
    image: "/images/service-bridal.png",
  },
  {
    title: "Party Makeup",
    description: "Glamorous and sophisticated looks for evenings and events.",
    icon: <Paintbrush className="w-5 h-5" />,
    image: "/images/service-party.png",
  },
  {
    title: "HD Makeup",
    description: "High-definition flawless finish perfect for photography.",
    icon: <Sparkles className="w-5 h-5" />,
    image: "/images/service-hd.png",
  },
  {
    title: "Airbrush Makeup",
    description: "Weightless, waterproof, and extremely durable perfection.",
    icon: <Droplets className="w-5 h-5" />,
    image: "/images/service-airbrush.png",
  },
  {
    title: "Hair Styling",
    description: "Elegant updos, beautiful curls, and contemporary styles.",
    icon: <Scissors className="w-5 h-5" />,
    image: "/images/service-hair-styling.png",
  },
  {
    title: "Hair Spa",
    description: "Deep conditioning and relaxing spa treatments for healthy hair.",
    icon: <Droplets className="w-5 h-5" />,
    image: "/images/service-hair-spa.png",
  },
  {
    title: "Facial Treatment",
    description: "Premium glowing facials tailored to your skin type.",
    icon: <Sparkles className="w-5 h-5" />,
    image: "/images/service-facial.png",
  },
  {
    title: "Skin Care",
    description: "Luxury treatments to rejuvenate and refresh your skin.",
    icon: <Droplets className="w-5 h-5" />,
    image: "/images/service-skin-care.png",
  },
  {
    title: "Nail Art",
    description: "Elegant manicures, extensions, and beautiful nail designs.",
    icon: <Paintbrush className="w-5 h-5" />,
    image: "/images/service-nail-art.png",
  },
  {
    title: "Mehendi Design",
    description: "Intricate traditional and modern henna designs.",
    icon: <Sparkles className="w-5 h-5" />,
    image: "/images/service-mehendi.png",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-card relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-wider uppercase text-sm mb-2"
          >
            Our Expertise
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Premium Beauty Services
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-primary/40 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card className="h-full overflow-hidden bg-background/50 backdrop-blur-sm border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 group cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/images/hero-bg.png";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 right-4 bg-background/90 p-2 rounded-full shadow-lg transform translate-y-10 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-primary">{service.icon}</span>
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="font-serif text-xl group-hover:text-primary transition-colors">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
