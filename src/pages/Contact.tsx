import { FadeIn } from "../components/ui/FadeIn";
import { PageTransition } from "../components/ui/PageTransition";
import { Twitter, Instagram, Youtube, ChevronRight } from "lucide-react";

export function Contact() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-nordic-bg pt-32 pb-0">
        <div className="flex flex-col md:flex-row min-h-[80vh]">
          {/* Left Column: Info (Beige Background) */}
          <div className="w-full md:w-[40%] px-6 md:px-12 pb-12 md:pb-0 flex flex-col">
            <FadeIn>
              <h1 className="text-4xl md:text-5xl font-light mb-20 text-nordic-text">
                Contact
              </h1>
            </FadeIn>

            <div className="mt-auto mb-20 space-y-12">
              <FadeIn delay={0.2}>
                <div className="text-sm text-nordic-text/80 leading-relaxed font-light">
                  <p>Bengaluru, India</p>
                  <p>12th Main, Indiranagar, 560038</p>
                </div>
              </FadeIn>

              <FadeIn delay={0.3}>
                <p className="text-sm text-nordic-text/80 font-light">
                  +91 80 1234 5678
                </p>
              </FadeIn>

              <FadeIn delay={0.4}>
                <div className="flex gap-6">
                  <a
                    href="#"
                    className="text-nordic-text hover:text-black/60 transition-colors"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="text-nordic-text hover:text-black/60 transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="text-nordic-text hover:text-black/60 transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Right Column: Form (White Background) */}
          <div className="w-full md:w-[60%] bg-white px-6 md:px-20 py-12 md:py-20">
            <FadeIn delay={0.2} className="max-w-xl mx-auto md:mx-0">
              <form className="space-y-12">
                {/* Name */}
                <div className="group">
                  <label className="text-[10px] uppercase tracking-widest text-nordic-muted mb-2 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    className="w-full border-b border-black/10 py-3 text-sm font-light text-nordic-text outline-none focus:border-black transition-colors bg-transparent"
                  />
                </div>

                {/* Email */}
                <div className="group">
                  <label className="text-[10px] uppercase tracking-widest text-nordic-muted mb-2 block">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="mail@gmail.com"
                    className="w-full border-b border-black/10 py-3 text-sm font-light text-nordic-text outline-none focus:border-black transition-colors bg-transparent placeholder:text-nordic-muted/50"
                  />
                </div>

                {/* Phone */}
                <div className="group">
                  <label className="text-[10px] uppercase tracking-widest text-nordic-muted mb-2 block">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+91"
                    className="w-full border-b border-black/10 py-3 text-sm font-light text-nordic-text outline-none focus:border-black transition-colors bg-transparent placeholder:text-nordic-text"
                  />
                </div>

                {/* Subject */}
                <div className="group relative">
                  <label className="text-[10px] uppercase tracking-widest text-nordic-muted mb-2 block">
                    Subject
                  </label>
                  <select
                    defaultValue=""
                    className="w-full border-b border-black/10 py-3 text-sm font-light text-nordic-text outline-none focus:border-black transition-colors bg-transparent appearance-none cursor-pointer"
                  >
                    <option value="" disabled>
                      Select...
                    </option>
                    <option value="order">Order Inquiry</option>
                    <option value="press">Press & Media</option>
                    <option value="other">Other</option>
                  </select>
                  <div className="absolute right-0 bottom-4 pointer-events-none text-nordic-muted">
                    <span className="text-[10px]">▼</span>
                  </div>
                </div>

                {/* Message */}
                <div className="group">
                  <label className="text-[10px] uppercase tracking-widest text-nordic-muted mb-2 block">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full border-b border-black/10 py-3 text-sm font-light text-nordic-text outline-none focus:border-black transition-colors bg-transparent resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-8">
                  <button
                    type="submit"
                    name="send-message"
                    className="w-full flex justify-between items-center border border-black/10 px-6 py-4 text-xs uppercase tracking-widest text-nordic-text hover:bg-black hover:text-white transition-all duration-300 group"
                  >
                    <span>Send Message</span>
                    <ChevronRight className="w-4 h-4 text-nordic-muted group-hover:text-white transition-colors" />
                  </button>
                </div>
              </form>
            </FadeIn>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}

