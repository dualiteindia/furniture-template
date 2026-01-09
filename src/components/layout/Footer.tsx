import { FadeIn } from "../ui/FadeIn";
import { Link } from "react-router-dom";
import { Twitter, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-0 px-6 md:px-12 overflow-hidden flex flex-col min-h-[80vh]">
      {/* Top Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 flex-grow">
        {/* Left: Newsletter */}
        <div className="md:col-span-5 flex flex-col justify-start pt-4">
          <FadeIn>
            <h3 className="text-3xl md:text-4xl font-light mb-4 tracking-tight">
              Subscribe to Newsletter
            </h3>
            <p className="text-sm text-white/60 mb-16 font-light">
              Get furniture notes, once a month
            </p>

            <div className="max-w-md">
              <label className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block">
                Your Email
              </label>
              <div className="flex border-b border-white/20 pb-4">
                <input
                  type="email"
                  placeholder="mail@gmail.com"
                  className="bg-transparent border-none outline-none text-base w-full placeholder:text-white/20 text-white font-light"
                />
                <button
                  className="text-[10px] uppercase tracking-widest hover:text-white/70 transition-colors"
                  name="subscribe"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right: Navigation & Info */}
        <div className="md:col-span-7 flex flex-col md:flex-row justify-between gap-12">
          {/* Address & Socials */}
          <div className="flex-1">
            <FadeIn delay={0.1}>
              <div className="text-xs text-white/80 leading-relaxed font-light mb-8">
                <p className="font-medium text-white mb-1">Bengaluru, India</p>
                <p>12th Main, Indiranagar, 560038</p>
              </div>

              <div className="flex gap-6">
                <a href="#" className="hover:text-white/70 transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="hover:text-white/70 transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="hover:text-white/70 transition-colors">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Links Column */}
          <div className="flex-1">
            <FadeIn delay={0.2}>
              <ul className="space-y-6 text-xs text-white/80 font-light">
                <li>
                  <Link
                    to="/collection"
                    className="hover:text-white transition-colors"
                  >
                    Collection
                  </Link>
                </li>
                <li>
                  <Link
                    to="/clients"
                    className="hover:text-white transition-colors"
                  >
                    Clients
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="hover:text-white transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </FadeIn>
          </div>

          {/* Empty column to maintain spacing if needed, or just remove */}
          <div className="flex-1"></div>
        </div>
      </div>

      {/* Bottom: Brand Wordmark */}
      <div className="mt-24 w-full overflow-hidden">
        <FadeIn direction="up" delay={0.5}>
          <div className="flex justify-between items-end mb-4 px-1">
            <span className="text-[10px] text-white/40 uppercase tracking-widest">
              © NORDEN - Furniture Design Studio. All Rights Reserved.
            </span>
          </div>
          <h1 className="text-[24vw] leading-[0.7] font-medium tracking-tighter text-center select-none pointer-events-none text-white translate-y-[5%]">
            NORDEN
          </h1>
        </FadeIn>
      </div>
    </footer>
  );
}

