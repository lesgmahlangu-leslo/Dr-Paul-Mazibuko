import {motion} from "motion/react";
import {IMAGES} from "../constants";

export function Bio() {
  return (
    <section id="about" className="py-32 bg-brand-neutral/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-10">My Bio</h2>
            <div className="space-y-6 text-brand-text/80 leading-relaxed font-light">
              <p>
                Dr. Paul Mazibuko is a visionary leader, dedicated pastor, and compassionate counsellor with over two decades of experience in ministry and human development. His journey began with a profound calling to serve and uplift communities through the power of faith and practical wisdom.
              </p>
              <p>
                As a sought-after global speaker, Dr. Paul has travelled extensively, sharing messages of hope, restoration, and purpose. His unique approach combines deep theological insights with contemporary psychological principles, making his teachings accessible and transformative for diverse audiences.
              </p>
              <p>
                In his role as a couple's counsellor, he has helped hundreds of families rebuild and strengthen their relationships. His commitment to the sanctity of marriage and family life is reflected in his best-selling books and regular workshops that empower partners to communicate effectively and love unconditionally.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-2xl relative z-10">
              <img 
                src={IMAGES.BIO} 
                alt="Dr. Paul Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Design frame */}
            <div className="absolute -top-6 -right-6 w-full h-full border border-brand-primary/30 -z-0"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
