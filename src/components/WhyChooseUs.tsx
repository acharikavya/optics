export default function WhyChooseUs() {
  const features = [
    {
      title: "Advanced Eye Testing",
      desc: "State-of-the-art computerized equipment",
    },
    {
      title: "Stylish Frame Collection",
      desc: "Over 500 frames from leading global brands",
    },
    {
      title: "Expert Guidance",
      desc: "Personalized frame fitting and lens advice",
    },
    {
      title: "After Sales Support",
      desc: "Frame adjustments & lens replacements",
    },
  ];

  return (
    <section className="bg-zinc-950 text-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <div>
            <p className="uppercase tracking-widest text-amber-500 text-sm mb-4">WHY CHOOSE US</p>
            <h2 className="text-5xl font-serif leading-tight">
              The OptiLens <span className="text-amber-600">Difference</span>
            </h2>
            <p className="mt-8 text-lg text-gray-300 max-w-md">
              We’re not just an optical store — we’re your vision care partners.
            </p>
          </div>

          {/* Right Side - Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:border-amber-600/40 transition-all group"
              >
                <h3 className="text-xl font-semibold mb-3 group-hover:text-amber-500 transition">
                  {feature.title}
                </h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}