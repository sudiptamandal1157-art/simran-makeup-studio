import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/images/about.png" 
                alt="Professional makeup artist at work" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            
            <div className="absolute -bottom-8 -right-8 bg-card p-6 rounded-xl shadow-xl max-w-xs border border-border hidden md:block">
              <p className="font-serif italic text-xl text-primary mb-2">"True beauty is an expression of the soul."</p>
              <p className="text-sm text-muted-foreground">— Simran, Founder</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col space-y-6"
          >
            <div>
              <h4 className="text-primary font-medium tracking-wider uppercase text-sm mb-2">Welcome to</h4>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
                An Oasis of Elegance & Beauty
              </h2>
            </div>
            
            <div className="w-20 h-1 bg-primary/40 rounded-full" />

            <p className="text-muted-foreground text-lg leading-relaxed">
              At Simran Makeup Studio, we believe that every individual carries a unique radiance. Our mission is to enhance your natural beauty with precision, artistry, and the finest luxury products available.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Led by highly experienced beauty professionals, our Parisian-inspired atelier offers an intimate, unhurried experience. From spectacular bridal transformations to flawless everyday glam, you are in extraordinary hands.
            </p>

            <ul className="space-y-3 pt-4">
              {[
                "Experienced Beauty Professionals",
                "100% Customer Satisfaction",
                "Premium Luxury Products",
                "Hygienic & Relaxing Environment"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-foreground font-medium">
                  <CheckCircle2 className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
