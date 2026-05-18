import {motion} from "motion/react";
import {Phone, Mail, MapPin, Send} from "lucide-react";
import {CONTACT_INFO} from "../constants";

export function ContactSection() {
  return (
    <section id="contact" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl font-bold mb-4">Contact</h2>
            <p className="text-xl text-brand-primary font-medium uppercase tracking-[0.2em] mb-12">
              LET'S GET PERSONAL
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  {CONTACT_INFO.PHONE.map((p, i) => (
                    <p key={i} className="text-xl font-medium">{p}</p>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <p className="text-xl font-medium">{CONTACT_INFO.EMAIL}</p>
              </div>

              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <p className="text-xl font-medium text-brand-alt font-light">
                  Johannesburg, South Africa
                </p>
              </div>
            </div>

            <div className="mt-20 p-8 border border-brand-neutral bg-brand-neutral/20 rounded-sm">
              <h4 className="font-bold mb-4 uppercase tracking-widest text-xs">Office Hours</h4>
              <p className="text-sm text-brand-alt">Mon - Fri: 08:00 AM - 05:00 PM</p>
              <p className="text-sm text-brand-alt mt-1">Weekend: By Appointment Only</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-brand-neutral/30 p-10 rounded-sm relative"
          >
            <div className="absolute top-0 left-0 right-0 h-2 bg-brand-secondary"></div>
            <h3 className="text-2xl font-bold mb-8 uppercase tracking-widest text-center">
              BOOK Dr PAUL. INQUIRE NOW
            </h3>
            
            <form className="space-y-6">
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold mb-2 text-brand-alt">Name:</label>
                <input 
                  type="text" 
                  className="w-full bg-white border border-brand-neutral p-4 focus:ring-1 focus:ring-brand-primary outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold mb-2 text-brand-alt">Email Address:</label>
                <input 
                  type="email" 
                  className="w-full bg-white border border-brand-neutral p-4 focus:ring-1 focus:ring-brand-primary outline-none transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold mb-2 text-brand-alt">Company:</label>
                  <input 
                    type="text" 
                    className="w-full bg-white border border-brand-neutral p-4 focus:ring-1 focus:ring-brand-primary outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold mb-2 text-brand-alt">Contact Number:</label>
                  <input 
                    type="text" 
                    className="w-full bg-white border border-brand-neutral p-4 focus:ring-1 focus:ring-brand-primary outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold mb-2 text-brand-alt">Booking Details or Message:</label>
                <textarea 
                  rows={4}
                  className="w-full bg-white border border-brand-neutral p-4 focus:ring-1 focus:ring-brand-primary outline-none transition-all"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-black text-white p-5 font-bold uppercase tracking-[0.3em] text-xs hover:bg-brand-primary transition-all flex items-center justify-center group"
              >
                Submit
                <Send className="w-4 h-4 ml-3 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
