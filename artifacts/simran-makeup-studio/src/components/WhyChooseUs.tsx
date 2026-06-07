import React from "react";
import { motion } from "framer-motion";
import { Clock, Users, Award, Shield, DollarSign, Heart, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  { icon: <Clock className="w-8 h-8" />, title: "24/7 Service", desc: "Available round the clock for your convenience." },
  { icon: <Users className="w-8 h-8" />, title: "Professional Artists", desc: "Highly trained and experienced beauty experts." },
  { icon: <Award className="w-8 h-8" />, title: "Premium Products", desc: "Using only the finest luxury makeup brands." },
  { icon: <Shield className="w-8 h-8" />, title: "Hygienic Environment", desc: "Strict sanitization protocols for your safety." },
  { icon: <DollarSign className="w-8 h-8" />, title: "Affordable Pricing", desc: "Luxury services at competitive rates." },
  { icon: <Heart className="w-8 h-8" />, title: "Customer Satisfaction", desc: "Committed to exceeding your expectations." },
  { icon: <Star className="w-8 h-8" />, title: "5-Star Rated", desc: "Consistently top-rated by our lovely clients." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-background relative border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-wider uppercase text-sm mb-2"
          >
            The Simran Difference
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Why Choose Us
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-primary/40 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-center">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={index === features.length - 1 ? "sm:col-span-2 lg:col-span-3 xl:col-span-1" : ""}
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-colors duration-300 text-center group">
                <CardContent className="pt-8 pb-6 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="font-serif text-xl font-medium mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
