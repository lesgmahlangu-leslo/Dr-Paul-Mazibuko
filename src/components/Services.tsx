import {motion} from "motion/react";
import {IMAGES} from "../constants";

const services = [
  {
    id: "01",
    title: "Author",
    description: "Sharing wisdom and spiritual insights through published works that inspire and transform lives.",
    image: IMAGES.AUTHOR,
  },
  {
    id: "02",
    title: "Couples Counselor",
    description: "Helping couples build strong foundations and navigate challenges with empathy and biblical guidance.",
    image: IMAGES.COUPLES,
  },
  {
    id: "03",
    title: "Global Speaker",
    description: "Delivering powerful messages across the globe, inspiring audiences to reach their full potential.",
    image: IMAGES.SPEAKER,
  },
];

export function Services() {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="relative aspect-[4/3] mb-8 overflow-hidden rounded-sm">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 w-10 h-10 bg-white flex items-center justify-center font-display font-medium text-brand-primary">
                  {service.id}
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-4 group-hover:text-brand-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-brand-alt leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="h-px w-full bg-brand-neutral mb-6 overflow-hidden">
                <motion.div 
                  initial={{ x: "-100%" }}
                  whileInView={{ x: "0%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-brand-primary w-full"
                />
              </div>
              <a href="#" className="inline-block uppercase tracking-[0.2em] text-xs font-bold hover:text-brand-primary transition-colors">
                Learn More
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
