import React from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    name: "Priya Sharma",
    role: "Bride",
    content: "Absolutely magical experience! Simran and her team made me look exactly how I always dreamed of on my wedding day. The makeup lasted all night through tears and dancing. Highly recommend!",
    rating: 5,
  },
  {
    name: "Ananya Patel",
    role: "Party Makeup",
    content: "The best salon in Bhubaneswar! The staff is so polite and the ambiance is very relaxing. My evening glam was flawless and received so many compliments.",
    rating: 5,
  },
  {
    name: "Roshni Das",
    role: "Bride",
    content: "I chose them for my engagement and wedding. The airbrush makeup was extremely lightweight and looked so natural in photos. A truly luxury experience.",
    rating: 5,
  },
  {
    name: "Meera Mahapatra",
    role: "Hair Styling",
    content: "Got a premium hair spa and styling done here. The expertise of the stylists is unmatched. The products they use are top notch.",
    rating: 5,
  },
  {
    name: "Sneha Reddy",
    role: "Bride",
    content: "From the first consultation to the final look, everything was handled professionally. They listened to what I wanted and delivered beyond expectations.",
    rating: 5,
  },
];

export default function CustomerReviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="reviews" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative bg elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-wider uppercase text-sm mb-2"
          >
            Testimonials
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Love from Our Clients
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-primary/40 mx-auto rounded-full"
          />
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {reviews.map((review, index) => (
                <div className="flex-[0_0_100%] min-w-0 pl-4 pr-4" key={index}>
                  <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center shadow-lg relative">
                    <Quote className="w-12 h-12 text-primary/20 absolute top-8 left-8" />
                    
                    <div className="flex justify-center space-x-1 mb-6 relative z-10">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                      ))}
                    </div>
                    
                    <p className="text-lg md:text-xl text-muted-foreground font-light italic mb-8 relative z-10 leading-relaxed">
                      "{review.content}"
                    </p>
                    
                    <div className="relative z-10">
                      <h4 className="font-serif font-bold text-lg text-foreground">{review.name}</h4>
                      <p className="text-sm text-primary font-medium uppercase tracking-widest mt-1">{review.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <Button
            variant="outline"
            size="icon"
            className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 rounded-full w-12 h-12 bg-background shadow-md border-border hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={scrollPrev}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 rounded-full w-12 h-12 bg-background shadow-md border-border hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={scrollNext}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </section>
  );
}
