import {Header} from "./components/Header";
import {Hero} from "./components/Hero";
import {Services} from "./components/Services";
import {Bio} from "./components/Bio";
import {Portfolio} from "./components/Portfolio";
import {Testimonials} from "./components/Testimonials";
import {ContactSection} from "./components/ContactSection";
import {Footer} from "./components/Footer";
import {motion, useScroll, useSpring} from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-primary z-[60] origin-left"
        style={{ scaleX }}
      />
      
      <Header />
      
      <main>
        <Hero />
        <Services />
        <Bio />
        <Portfolio />
        <Testimonials />
        <ContactSection />
      </main>

      <Footer />

      {/* Floating Action Button (Go to Top) */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="fixed bottom-10 right-10 p-4 bg-black text-white rounded-sm shadow-xl z-50 hover:bg-brand-primary transition-all group"
      >
        <svg className="w-5 h-5 transition-transform group-hover:-translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>
    </div>
  );
}
