import {motion} from "motion/react";

export function Header() {
  const navItems = ["Home", "About", "Services", "Portfolio", "Contact"];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-neutral/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2"
        >
          <div className="text-2xl font-bold tracking-tighter text-brand-primary flex items-center">
            <span className="text-3xl">PM</span>
          </div>
        </motion.div>

        <nav className="hidden md:flex items-center space-x-10">
          {navItems.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium hover:text-brand-primary transition-colors uppercase tracking-widest"
            >
              {item}
            </motion.a>
          ))}
        </nav>

        <div className="md:hidden">
          <button className="text-brand-text">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
