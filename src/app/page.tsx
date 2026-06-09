import BrandAnimation from "./components/BrandAnimation";
import ScrollArcGallery from "./components/ScrollArcGallery";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import IntroScreen from "./components/IntroScreen";
import WhyRawdose from "./components/WhyRawdose";
export default function Home() {
  return (
    <div className="bg-[#080808] text-white">
      <IntroScreen />

      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5 bg-[#080808]/90 backdrop-blur-md border-b border-white/5">
        <span className="text-lg font-black tracking-[0.25em] uppercase text-white">RAWDOSE</span>
        <ul className="hidden md:flex items-center gap-10 text-xs text-white/50 tracking-[0.2em] uppercase">
          <li><a href="#about" className="hover:text-white transition-colors duration-200">About</a></li>
          <li><a href="#how" className="hover:text-white transition-colors duration-200">How It Works</a></li>
          <li><a href="#flavours" className="hover:text-white transition-colors duration-200">Flavours</a></li>
          <li><a href="#brands" className="hover:text-white transition-colors duration-200">Brands</a></li>
        </ul>
        <a
          href="#cta"
          className="text-xs uppercase tracking-[0.2em] bg-[#f7931e] text-black px-6 py-3 font-bold hover:bg-[#f15a24] transition-colors duration-200"
        >
          Find a Machine
        </a>
      </nav>

      {/* ── HERO ── */}
      <HeroSection />

      {/* ── ABOUT ── */}
      <section id="about" className="py-52 px-8 md:px-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-[#f7931e] text-xs tracking-[0.35em] uppercase mb-5">
              01 — What Is RAWDOSE
            </p>
            <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.95] tracking-tight mb-8">
              PROTEIN,<br />
              YOUR WAY,<br />
              INSTANTLY.
            </h2>
            <p className="text-white/55 text-lg leading-relaxed mb-6">
              RAWDOSE is an advanced dispensing machine built exclusively for gyms. Walk up,
              choose your preferred flavour, pay with card or UPI, and receive a precisely
              measured serving of high-quality raw protein powder — dispensed fresh, right
              when you need it.
            </p>
            <p className="text-white/55 text-lg leading-relaxed">
              No more lugging heavy tubs to the gym. No overpriced shaker bars. Just pure,
              clean protein sourced directly from our trusted partnership brands — ready to
              mix with water or milk in seconds.
            </p>
          </div>

          <div className="relative h-[560px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=900&q=80"
              alt="Premium protein powder"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="inline-block bg-[#f7931e] text-black text-xs font-bold uppercase tracking-widest px-4 py-2">
                High Quality · Partnership Sourced
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <HowItWorks />

      {/* ── FLAVOURS ── */}
      <section id="flavours" className="py-52 px-8 md:px-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#f7931e] text-xs tracking-[0.35em] uppercase mb-5">
            03 — Flavours
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.95] tracking-tight">
              SIX BOLD<br />FLAVOURS.
            </h2>
            <p className="text-white/50 text-base max-w-sm md:mb-1">
              Crafted with natural ingredients. Zero artificial fillers.
              Just pure protein that actually tastes good.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              {
                name: "Chocolate",
                bg: "#1A0C06",
                accent: "#D4622A",
                desc: "Rich, dark chocolate — the classic post-workout reward.",
              },
              {
                name: "Vanilla",
                bg: "#1A1608",
                accent: "#F5CC5A",
                desc: "Smooth, sweet and clean. Pairs perfectly with cold milk.",
              },
              {
                name: "Strawberry",
                bg: "#1A0610",
                accent: "#FF4D75",
                desc: "Fresh and fruity. Ideal with cold water on a hot day.",
              },
              {
                name: "Mango",
                bg: "#1A1000",
                accent: "#FFAA00",
                desc: "Tropical and refreshing — a sunny post-gym favourite.",
              },
              {
                name: "Mint Choc",
                bg: "#04140C",
                accent: "#00CC77",
                desc: "Cool mint meets dark chocolate. Bold and invigorating.",
              },
              {
                name: "Unflavoured",
                bg: "#111111",
                accent: "#999999",
                desc: "Pure and neutral. Add to anything — maximum versatility.",
              },
            ].map(({ name, bg, accent, desc }) => (
              <div
                key={name}
                className="relative p-8 md:p-10 overflow-hidden group cursor-default"
                style={{ backgroundColor: bg }}
              >
                <div
                  className="w-14 h-14 rounded-full mb-8 opacity-90 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: accent }}
                />
                <h3 className="text-xl md:text-2xl font-black uppercase mb-3">{name}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
                <div
                  className="absolute bottom-0 left-0 right-0 h-[3px] opacity-70"
                  style={{ backgroundColor: accent }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY RAWDOSE ── */}
      <WhyRawdose />

      {/* ── ELEVATING BRANDS ── */}
      <ScrollArcGallery />

      {/* ── BRAND ANIMATION ── */}
      <BrandAnimation />

      {/* ── FULL-WIDTH BANNER ── */}
      <section
        className="relative h-[65vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="absolute inset-0 bg-[#080808]/72" />
        <div className="relative z-10 text-center px-8">
          <p className="text-[#f7931e] text-xs tracking-[0.35em] uppercase mb-5">
            Available At Your Gym
          </p>
          <h2 className="text-[clamp(3.5rem,11vw,9rem)] font-black uppercase text-white leading-[0.9]">
            FUEL YOUR<br />
            <span className="text-[#f7931e]">GAINS.</span>
          </h2>
        </div>
      </section>

      {/* ── PARTNERSHIP BRANDS ── */}
      <section id="brands" className="py-52 px-8 md:px-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#f7931e] text-xs tracking-[0.35em] uppercase mb-5">
            05 — Partnership Brands
          </p>
          <div className="grid md:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-black uppercase leading-[0.95] tracking-tight mb-8">
                SOURCED<br />FROM THE<br />BEST.
              </h2>
              <p className="text-white/55 text-lg leading-relaxed mb-6">
                We don't manufacture our protein — we partner with the best. Each brand in
                our network is rigorously vetted for quality, purity, and consistency.
                Only brands that meet our strict standards make it into RAWDOSE machines.
              </p>
              <p className="text-white/55 text-lg leading-relaxed mb-10">
                Whether it's whey isolate, concentrate, or plant-based protein — every
                flavour in every machine is backed by a brand you can trust, verified
                batch by batch.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#f7931e]" />
                <span className="text-white/60 text-sm uppercase tracking-widest">
                  All brands are third-party quality verified
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { type: "Whey Isolate", detail: "Fastest absorbing · Post-workout ideal" },
                { type: "Whey Concentrate", detail: "Balanced profile · Great value" },
                { type: "Plant Based", detail: "Vegan friendly · Pea & rice blend" },
                { type: "Casein", detail: "Slow release · Ideal before sleep" },
              ].map(({ type, detail }) => (
                <div
                  key={type}
                  className="border border-white/8 p-8 hover:border-[#f7931e]/40 transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#f7931e]/10 border border-[#f7931e]/20 mb-5 flex items-center justify-center group-hover:bg-[#f7931e]/20 transition-colors duration-300">
                    <div className="w-3 h-3 rounded-full bg-[#f7931e]" />
                  </div>
                  <p className="text-sm font-black uppercase tracking-wider mb-2">{type}</p>
                  <p className="text-white/35 text-xs leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>



      {/* ── CTA ── */}
      <section id="cta" className="py-52 px-8 md:px-16" style={{ background: "linear-gradient(135deg, #af2d05 0%, #f15a24 50%, #f7931e 100%)" }}>
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-black/50 text-xs tracking-[0.35em] uppercase mb-6">
            Get RAWDOSE At Your Gym
          </p>
          <h2 className="text-[clamp(3rem,9vw,8rem)] font-black uppercase text-black leading-[0.9] tracking-tight mb-8">
            FIND A<br />RAWDOSE<br />MACHINE.
          </h2>
          <p className="text-black/60 text-xl mb-14 max-w-lg mx-auto leading-relaxed">
            RAWDOSE is expanding across gyms nationwide. Ask your gym manager to get one
            installed, or reach out to us directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@rawdose.in"
              className="bg-black text-[#f7931e] px-12 py-5 font-black uppercase tracking-[0.2em] hover:bg-[#111] transition-colors duration-200 text-sm"
            >
              Contact Us
            </a>
            <a
              href="mailto:gyms@rawdose.in"
              className="bg-transparent border-2 border-black text-black px-12 py-5 font-black uppercase tracking-[0.2em] hover:bg-black hover:text-[#f7931e] transition-colors duration-200 text-sm"
            >
              Get It At Your Gym
            </a>
          </div>
        </div>
      </section>
      {/* ── SCROLL ARC GALLERY ── */}
      <ScrollArcGallery />

      {/* ── FOOTER ── */}
      <footer className="py-20 px-8 md:px-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-xl font-black tracking-[0.25em] uppercase">RAWDOSE</span>
          <p className="text-white/25 text-sm text-center">
            Premium protein dispensed fresh at your gym. Quality you can trust.
          </p>
          <p className="text-white/20 text-xs">© 2026 RAWDOSE. All rights reserved.</p>
        </div>
      </footer>


    </div>
  );
}
