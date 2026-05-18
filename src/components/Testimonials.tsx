import {motion} from "motion/react";
import {Quote} from "lucide-react";

const testimonials = [
  {
    text: "Dr. Paul's guidance saved our marriage. His wisdom and practical advice gave us the tools we needed to communicate again.",
    author: "Sarah & Mark J.",
    role: "Counselling Clients",
  },
  {
    text: "An incredible speaker with a message that resonates deep within. Every time I hear him speak, I feel empowered to change.",
    author: "David M.",
    role: "Seminar Attendee",
  },
  {
    text: "His books are a treasure trove of spiritual insights. A must-read for anyone looking for deeper meaning in their life.",
    author: "Elena R.",
    role: "Reader",
  },
];

export function Testimonials() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-5xl font-bold mb-4">What people say</h2>
          <p className="text-brand-alt max-w-2xl mx-auto font-light">
            These are some of the people Paul has worked with, see the impact made in their lives.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 bg-brand-neutral/30 rounded-lg text-left relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-primary/10" />
              <p className="text-brand-text mb-8 italic leading-relaxed">
                "{t.text}"
              </p>
              <div>
                <h4 className="font-bold text-brand-text">{t.author}</h4>
                <p className="text-xs uppercase tracking-widest text-brand-primary font-semibold mt-1">
                  {t.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
