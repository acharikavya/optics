import Link from "next/link";

const SocialIcons = [
  { label: "Instagram", path: "M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10A5 5 0 0 1 12 7zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-.75a.875.875 0 1 1 0 1.75.875.875 0 0 1 0-1.75z" },
  { label: "Facebook", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
  { label: "Twitter/X", path: "M4 4l16 16M4 20L20 4" },
  { label: "YouTube", path: "M22.54 6.42a2.78 2.78 0 0 0-1.95-1.95C18.88 4 12 4 12 4s-6.88 0-8.59.47a2.78 2.78 0 0 0-1.95 1.95A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" },
];

const QUICK_LINKS = ["Eyeglasses", "Sunglasses", "Contact Lenses", "Computer Glasses", "Kids Eyewear", "Collections"];
const INFO = ["About Us", "Blog", "Eye Care Tips", "Privacy Policy", "Terms of Service", "Sitemap"];
const CONTACT = [
  "📞 1800-123-4567 (Free)",
  "✉️ care@optilens.in",
  "💬 Live Chat Support",
  "Store Locator",
  "Home Eye Test",
];

export default function Footer() {
  return (
    <footer className="bg-gray-100 px-4 md:px-10 pt-12 pb-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-gray-200 mb-8">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="font-heading font-extrabold text-xl text-gray-900 block mb-3">
            Opti<span style={{ color: "#F43F5E" }}>Lens</span>
          </Link>
          <p className="text-[13.5px] text-gray-500 leading-relaxed mb-5">
            India&apos;s most loved online optical store. Premium frames, certified lenses &amp; expert eye care.
          </p>
          <div className="flex gap-2.5">
            {SocialIcons.map(({ label, path }) => (
              <Link
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:border-pink-300 hover:text-gray-900 transition"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={path} />
                </svg>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-gray-900 mb-4">Quick Links</h4>
          <ul className="space-y-2.5">
            {QUICK_LINKS.map((l) => (
              <li key={l}>
                <Link href="#" className="text-[13.5px] text-gray-500 hover:text-gray-900 transition">{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-gray-900 mb-4">Info</h4>
          <ul className="space-y-2.5">
            {INFO.map((l) => (
              <li key={l}>
                <Link href="#" className="text-[13.5px] text-gray-500 hover:text-gray-900 transition">{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-gray-900 mb-4">Contact</h4>
          <ul className="space-y-2.5">
            {CONTACT.map((l) => (
              <li key={l}>
                <Link href="#" className="text-[13.5px] text-gray-500 hover:text-gray-900 transition">{l}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-[12.5px] text-gray-400">
        <span>© 2026 OptiLens. All rights reserved.</span>
        <span>Made with ♥ in India</span>
        <span>UPI · NetBanking · Visa · Mastercard · COD</span>
      </div>
    </footer>
  );
}
