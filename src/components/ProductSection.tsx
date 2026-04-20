"use client";

const products = [
  {
    id: 1,
    name: "AeroFrame Pro X1",
    price: "₹1,499",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600",
  },
  {
    id: 2,
    name: "VisionX Classic",
    price: "₹1,999",
    image: "https://images.unsplash.com/photo-1587560699334-bea93391dcef?q=80&w=600",
  },
  {
    id: 3,
    name: "Urban Glass Fit",
    price: "₹1,299",
    image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba3?q=80&w=600",
  },
  {
    id: 4,
    name: "Elite Frame X",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?q=80&w=600",
  },
];

export default function ProductSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* TITLE */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold">
            Bestselling Frames
          </h2>
          <button className="text-sm font-medium text-gray-600 hover:text-black">
            View All →
          </button>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 group"
            >
              
              {/* IMAGE */}
              <div className="h-40 bg-gray-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>

              {/* CONTENT */}
              <div className="p-4">
                <p className="font-semibold text-gray-900">
                  {item.name}
                </p>

                <p className="text-pink-500 font-bold mt-1">
                  {item.price}
                </p>

                {/* TAGS */}
                <div className="flex gap-2 mt-2">
                  <span className="text-xs bg-pink-100 text-pink-500 px-2 py-1 rounded-full">
                    UV400
                  </span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                    Polarised
                  </span>
                </div>

                {/* BUTTON */}
                <button className="mt-4 w-full py-2 rounded-lg bg-black text-white text-sm font-medium hover:bg-gray-800 transition">
                  Add to Cart
                </button>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}