const BRANDS = ["Ray-Ban", "Oakley", "Lenskart", "Vogue", "Fastrack", "Titan", "Prada", "Gucci", "Carrera", "Persol", "Police"];

export default function BrandsStrip() {
  return (
    <div className="bg-gray-100 border-y border-gray-200 py-6 px-6 lg:px-12 flex items-center gap-4 overflow-hidden">
      <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest shrink-0 mr-2">
        Brands
      </span>
      <div className="flex gap-8 md:gap-10 overflow-x-auto scrollbar-hide items-center">
        {BRANDS.map((b) => (
          <span
            key={b}
            className="font-heading font-bold text-base md:text-[17px] text-gray-300 whitespace-nowrap tracking-tight"
          >
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}
