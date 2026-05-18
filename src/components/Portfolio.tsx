import {motion} from "motion/react";
import {IMAGES} from "../constants";

const events = [
  {
    title: "Leadership Summit",
    location: "Cape Town",
    image: IMAGES.OTHER_1,
  },
  {
    title: "Community Outreach",
    location: "Pretoria",
    image: IMAGES.OTHER_2,
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-32 bg-brand-neutral/10">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12 text-center">Portfolio & Events</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden aspect-video rounded-sm shadow-lg"
            >
              <img 
                src={event.image} 
                alt={event.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8 text-white">
                <h4 className="text-xl font-bold">{event.title}</h4>
                <p className="text-sm opacity-80">{event.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
