import {motion} from "motion/react";
import {ArrowDown} from "lucide-react";
import {IMAGES} from "../constants";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-neutral/30">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20"
        >
          <div className="flex items-center space-x-4 mb-6">
            <span className="h-px w-12 bg-brand-primary"></span>
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-primary">Hello I'm</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-brand-text leading-[0.9]">
            Dr. Paul <br />
            <span className="text-brand-primary">Mazibuko</span>
          </h1>
          <p className="text-xl text-brand-alt mb-10 max-w-lg font-light leading-relaxed">
            Lead Pastor, Author and Counsellor. Dedicated to helping individuals and couples find their true path through faith and wisdom.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-brand-primary text-white font-semibold uppercase tracking-widest text-xs hover:bg-brand-primary/90 transition-all rounded shadow-lg shadow-brand-primary/20">
              Book Paul Now
            </button>
            <button className="px-8 py-4 border border-brand-text/20 text-brand-text font-semibold uppercase tracking-widest text-xs hover:bg-brand-text hover:text-white transition-all rounded">
              Contact
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative hidden md:block"
        >
          <div className="relative aspect-[4/5] rounded-tl-[120px] rounded-br-[120px] overflow-hidden shadow-2xl">
            <img 
              src={IMAGES.HERO} 
              alt="Dr. Paul Mazibuko" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-secondary/30 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-primary/20 rounded-full blur-3xl -z-10"></div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 right-10 flex flex-col items-center space-y-4">
        <span className="scroll-down-indicator uppercase tracking-[0.4em] text-[10px] text-brand-alt font-medium">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown className="w-5 h-5 text-brand-primary" />
        </motion.div>
      </div>

      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-neutral/20 -skew-x-12 transform translate-x-1/4"></div>
    </section>
  );
}
