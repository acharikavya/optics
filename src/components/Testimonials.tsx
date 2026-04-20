"use client";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Deepak Pai",
    location: "Ponda, South Goa",
    text: "The computerized eye test at OptiLens is far more detailed than what I've had elsewhere. The optometrist explained my eye condition clearly...",
    rating: 5,
    tag: "Complete Eye Exam",
  },
  {
    name: "Priya Naik",
    location: "Panaji, North Goa",
    text: "I've been coming to OptiLens for 8 years now. The eye test is always thorough, and the frame selection is incredible...",
    rating: 5,
    tag: "Rayban Clubmaster",
  },
  {
    name: "Rajan D'Souza",
    location: "Margao, South Goa",
    text: "Finally found an optical store that truly understands customer needs. The progressive lenses they recommended have completely changed my daily life...",
    rating: 5,
    tag: "Progressive Lenses",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="uppercase text-amber-600 text-sm tracking-[3px] font-medium mb-3">TESTIMONIALS</p>
          <h2 className="text-5xl font-serif text-gray-900">
            What Our Customers <span className="text-amber-600">Are Saying</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Real stories from real customers — the community trusts us with their vision.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="text-5xl text-amber-100">“</div>
                <div className="text-amber-500 text-xl">{"★".repeat(review.rating)}</div>
              </div>

              <p className="text-gray-700 leading-relaxed text-[15.5px] mb-8">
                “{review.text}”
              </p>

              <div className="pt-6 border-t border-gray-100">
                <p className="font-semibold text-gray-900">{review.name}</p>
                <p className="text-sm text-gray-500">{review.location}</p>
                <p className="text-xs text-amber-600 mt-2 font-medium">{review.tag}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}