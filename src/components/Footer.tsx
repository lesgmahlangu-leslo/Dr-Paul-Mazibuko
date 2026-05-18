import {BRAND_COLORS} from "../constants";

export function Footer() {
  return (
    <footer className="py-12 bg-white border-t border-brand-neutral">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="text-2xl font-bold tracking-tighter text-brand-primary mb-6 md:mb-0">
          PM
        </div>
        
        <div className="flex flex-col items-center md:items-end space-y-2">
          <p className="text-xs uppercase tracking-widest text-brand-alt font-medium">
            © {new Date().getFullYear()} Dr. Paul Mazibuko. All rights reserved.
          </p>
          <div className="flex space-x-6 text-[10px] uppercase tracking-widest font-bold text-brand-text">
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
