import React from "react";
import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-card pt-16 pb-8 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-primary">
              Simran<span className="text-foreground"> Studio</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium luxury beauty salon in Bhubaneswar specializing in extraordinary bridal transformations and professional makeup services.
            </p>
            <div className="flex space-x-3 pt-2">
              <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-border bg-background hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-border bg-background hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-border bg-background hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition-all">
                <MessageCircle className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "Home", href: "#home" },
                { name: "About Us", href: "#about" },
                { name: "Services", href: "#services" },
                { name: "Gallery", href: "#gallery" },
                { name: "Reviews", href: "#reviews" },
                { name: "Contact", href: "#contact" },
              ].map(link => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    onClick={(e) => scrollTo(e, link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Our Services</h4>
            <ul className="space-y-2">
              {[
                "Bridal Makeup",
                "Party Makeup",
                "HD & Airbrush Makeup",
                "Hair Styling & Spa",
                "Facial & Skin Care",
                "Nail Art & Mehendi",
              ].map(service => (
                <li key={service} className="text-muted-foreground text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="text-muted-foreground text-sm leading-relaxed">
                <span className="block font-medium text-foreground mb-1">Address:</span>
                Plot No. 15/15, Near ITER College Road, Panchasakha Nagar, Bhubaneswar, Odisha 751019
              </li>
              <li className="text-muted-foreground text-sm">
                <span className="block font-medium text-foreground mb-1">Phone:</span>
                +91 98765 43210
              </li>
              <li className="text-muted-foreground text-sm">
                <span className="block font-medium text-foreground mb-1">Hours:</span>
                Open 24 Hours
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-muted-foreground text-sm text-center md:text-left">
            © 2025 Simran Makeup Studio. All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
