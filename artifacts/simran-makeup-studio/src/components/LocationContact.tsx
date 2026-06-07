import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function LocationContact() {
  return (
    <section id="contact" className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h4 className="text-primary font-medium tracking-wider uppercase text-sm mb-2">Get in touch</h4>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">Contact Us</h2>
              <p className="text-muted-foreground text-lg mb-8">
                Ready for your transformation? Visit our studio or contact us to book your appointment.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center flex-shrink-0 border border-border shadow-sm">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-lg mb-1">Our Location</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Plot No. 15/15, Near ITER College Road, Near H.P. Gas Godam, Panchasakha Nagar, Jagmohan Nagar, Bhubaneswar, Odisha 751019, India
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center flex-shrink-0 border border-border shadow-sm">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-lg mb-1">Phone Number</h4>
                  <p className="text-muted-foreground">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center flex-shrink-0 border border-border shadow-sm">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif font-medium text-lg mb-1">Business Hours</h4>
                  <p className="text-muted-foreground font-medium text-primary">Open 24 Hours</p>
                </div>
              </div>
            </div>

            <Button 
              className="mt-4 bg-primary hover:bg-primary/90" 
              size="lg"
              onClick={() => window.open("https://maps.google.com/?q=Plot+No.+15/15,+Near+ITER+College+Road,+Panchasakha+Nagar,+Bhubaneswar,+Odisha+751019", "_blank")}
            >
              Get Directions
            </Button>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[500px] rounded-2xl overflow-hidden shadow-xl border border-border relative group"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3743.080928233513!2d85.79590827605485!3d20.25555411388506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a79fa4356e3b%3A0xc3f16ff36a2cd358!2sITER%2C%20Bhubaneswar%2C%20Odisha%20751030!5e0!3m2!1sen!2sin!4v1709664539890!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Simran Makeup Studio Location"
              className="grayscale-[30%] contrast-[90%] group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-700"
            />
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_20px_rgba(0,0,0,0.1)] rounded-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
