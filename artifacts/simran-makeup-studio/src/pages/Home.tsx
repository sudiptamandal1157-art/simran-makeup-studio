import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutUs from "../components/AboutUs";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Gallery from "../components/Gallery";
import CustomerReviews from "../components/CustomerReviews";
import Statistics from "../components/Statistics";
import AppointmentForm from "../components/AppointmentForm";
import LocationContact from "../components/LocationContact";
import Footer from "../components/Footer";
import FloatingElements from "../components/FloatingElements";

export default function Home() {
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary tracking-widest">
            Simran
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-muted-foreground tracking-[0.3em] uppercase text-sm mt-4"
          >
            Makeup Studio
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <CustomerReviews />
        <Statistics />
        <AppointmentForm />
        <LocationContact />
      </main>
      <Footer />
      <FloatingElements />
    </div>
  );
}
