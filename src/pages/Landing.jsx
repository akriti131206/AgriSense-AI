import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiCamera, FiDroplet, FiMessageSquare, FiTrendingUp, FiShoppingBag, FiCloud,
  FiArrowRight, FiChevronDown,
} from "react-icons/fi";
import { GiSprout, GiWheat, GiFarmTractor } from "react-icons/gi";
import { useState } from "react";
import Button from "../components/Button";
import { Card, FadeIn } from "../components/Card";
import StatCard from "../components/StatCard";
import { GrowingBadge } from "../components/States";

const FEATURES = [
  { icon: FiCamera, title: "Disease Detection", desc: "Snap a photo of any leaf and get an instant AI diagnosis with treatment steps.", to: "/disease-detection" },
  { icon: FiDroplet, title: "Irrigation Advisor", desc: "Know exactly how much to water, and when, based on soil, crop, and forecast.", to: "/irrigation-advisor" },
  { icon: FiMessageSquare, title: "AI Farm Assistant", desc: "Ask anything about your farm in your own language, day or night.", to: "/farm-assistant" },
  { icon: FiTrendingUp, title: "Yield Prediction", desc: "Forecast harvest size and revenue before the season even ends.", to: "/yield-prediction" },
  { icon: FiShoppingBag, title: "Marketplace", desc: "Sell directly to buyers with fair pricing, no middlemen.", to: "/marketplace" },
  { icon: FiCloud, title: "Weather Dashboard", desc: "Hyperlocal 7-day forecasts built for field decisions.", to: "/weather" },
];

const STEPS = [
  { title: "Add your field", desc: "Tell AgriSense what you're growing, where, and how much land you have." },
  { title: "Let the AI observe", desc: "Upload photos, check weather, and get daily recommendations tailored to your crop." },
  { title: "Act with confidence", desc: "Follow clear, ranked next steps for irrigation, treatment, and harvest timing." },
  { title: "Sell for more", desc: "List your harvest on the marketplace and connect straight with buyers." },
];

const TESTIMONIALS = [
  { name: "Suresh Patil", role: "Cotton farmer, Maharashtra", quote: "The disease detector caught leaf curl before I could even see it clearly myself. Saved half my crop." },
  { name: "Meena Devi", role: "Rice farmer, Bihar", quote: "I stopped over-watering once the irrigation advisor showed me the real numbers. My water bill dropped a lot." },
  { name: "Arvind Rao", role: "Wheat farmer, Punjab", quote: "Selling directly through the marketplace means I finally get a fair price for my grain." },
];

const FAQS = [
  { q: "Do I need special equipment to use AgriSense AI?", a: "No — just a smartphone. Photos from any camera work for disease detection, and all calculators run on details you already know about your field." },
  { q: "Which crops does the platform support?", a: "Wheat, rice, cotton, sugarcane, and maize are fully supported today, with more crops being added regularly." },
  { q: "Is the marketplace only for large farms?", a: "Not at all. Farmers of any size can list produce, from a few kilos to full truckloads." },
  { q: "Can I use AgriSense AI in my own language?", a: "Yes — the AI Farm Assistant supports several regional languages, with more on the way." },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="surface-card" style={{ padding: "1.1rem 1.4rem" }}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="d-flex justify-content-between align-items-center w-100"
        style={{ background: "none", border: "none", textAlign: "left" }}
      >
        <span style={{ fontWeight: 600 }}>{q}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }}><FiChevronDown /></motion.span>
      </button>
      {open && (
        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="text-soft mt-2 mb-0" style={{ fontSize: "0.9rem" }}>
          {a}
        </motion.p>
      )}
    </div>
  );
}

export default function Landing() {
  return (
    <div>
      {/* HERO */}
      <section className="bg-agri-gradient position-relative overflow-hidden">
        <div className="container py-5 py-lg-6" style={{ paddingTop: "4.5rem", paddingBottom: "4.5rem" }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <FadeIn>
                <GrowingBadge text="AI-Powered Smart Agriculture" />
                <h1 className="font-display mt-3" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)", fontWeight: 700, lineHeight: 1.08 }}>
                  Farm smarter,<br />grow with <span style={{ color: "var(--clr-primary)" }}>confidence.</span>
                </h1>
                <p className="text-soft mt-3" style={{ fontSize: "1.08rem", maxWidth: 480 }}>
                  AgriSense AI turns your phone into a field agronomist — diagnosing disease, planning irrigation,
                  predicting yield, and connecting you straight to buyers.
                </p>
                <div className="d-flex flex-wrap gap-3 mt-4">
                  <Button variant="primary" as={Link} to="/register" icon={FiArrowRight} iconPosition="right">Get Started Free</Button>
                  <Button variant="ghost" as={Link} to="/disease-detection">See it in action</Button>
                </div>
                <div className="d-flex gap-4 mt-5">
                  <div><div className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700 }}>50K+</div><div className="text-soft" style={{ fontSize: "0.8rem" }}>Farmers onboard</div></div>
                  <div><div className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700 }}>1,284</div><div className="text-soft" style={{ fontSize: "0.8rem" }}>Diseases caught</div></div>
                  <div><div className="font-display" style={{ fontSize: "1.5rem", fontWeight: 700 }}>18%</div><div className="text-soft" style={{ fontSize: "0.8rem" }}>Avg. yield lift</div></div>
                </div>
              </FadeIn>
            </div>
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="surface-glass position-relative"
                style={{ padding: "2rem", borderRadius: 28 }}
              >
                <div className="d-flex align-items-center gap-2 mb-3">
                  <GiSprout size={22} color="var(--clr-primary)" />
                  <span style={{ fontWeight: 700 }}>Field Health — Today</span>
                </div>
                <div className="row g-3">
                  <div className="col-6"><Card hover={false}><div className="text-soft" style={{ fontSize: "0.75rem" }}>Crop Health</div><div className="font-display" style={{ fontSize: "1.6rem", fontWeight: 700 }}>91%</div></Card></div>
                  <div className="col-6"><Card hover={false}><div className="text-soft" style={{ fontSize: "0.75rem" }}>Soil Moisture</div><div className="font-display" style={{ fontSize: "1.6rem", fontWeight: 700 }}>Optimal</div></Card></div>
                  <div className="col-6"><Card hover={false}><div className="text-soft" style={{ fontSize: "0.75rem" }}>Est. Yield</div><div className="font-display" style={{ fontSize: "1.6rem", fontWeight: 700 }}>58 q/ac</div></Card></div>
                  <div className="col-6"><Card hover={false}><div className="text-soft" style={{ fontSize: "0.75rem" }}>Rain (7d)</div><div className="font-display" style={{ fontSize: "1.6rem", fontWeight: 700 }}>40%</div></Card></div>
                </div>
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="position-absolute d-flex align-items-center justify-content-center"
                  style={{ bottom: -18, right: -18, width: 70, height: 70, borderRadius: 20, background: "var(--clr-accent)", boxShadow: "0 14px 30px rgba(249,168,37,0.4)" }}
                >
                  <GiFarmTractor size={30} color="#2a1a00" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="container py-5">
        <FadeIn className="text-center mb-5" style={{ maxWidth: 600, margin: "0 auto" }}>
          <div className="section-eyebrow">What you get</div>
          <h2 className="font-display mt-2" style={{ fontSize: "2rem", fontWeight: 700 }}>Every tool your field needs, in one app</h2>
        </FadeIn>
        <div className="row g-4">
          {FEATURES.map((f, i) => (
            <div className="col-12 col-md-6 col-lg-4" key={f.title}>
              <FadeIn delay={i * 0.06}>
                <Link to={f.to} className="d-block h-100">
                  <Card className="h-100">
                    <div className="d-flex align-items-center justify-content-center mb-3" style={{ width: 46, height: 46, borderRadius: 14, background: "rgba(46,125,50,0.1)" }}>
                      <f.icon size={22} color="var(--clr-primary)" />
                    </div>
                    <h5 style={{ fontWeight: 700 }}>{f.title}</h5>
                    <p className="text-soft mb-0" style={{ fontSize: "0.9rem" }}>{f.desc}</p>
                  </Card>
                </Link>
              </FadeIn>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-5" style={{ background: "var(--clr-bg-alt)" }}>
        <div className="container py-4">
          <FadeIn className="text-center mb-5" style={{ maxWidth: 600, margin: "0 auto" }}>
            <div className="section-eyebrow">The process</div>
            <h2 className="font-display mt-2" style={{ fontSize: "2rem", fontWeight: 700 }}>From seed to sale, guided at every step</h2>
          </FadeIn>
          <div className="row g-4">
            {STEPS.map((s, i) => (
              <div className="col-12 col-md-6 col-lg-3" key={s.title}>
                <FadeIn delay={i * 0.08}>
                  <div className="text-center">
                    <div className="font-mono mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: 52, height: 52, borderRadius: "50%", background: "var(--clr-primary)", color: "#fff", fontWeight: 700 }}>
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <h6 style={{ fontWeight: 700 }}>{s.title}</h6>
                    <p className="text-soft" style={{ fontSize: "0.88rem" }}>{s.desc}</p>
                  </div>
                </FadeIn>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="container py-5">
        <div className="row g-4">
          <div className="col-6 col-lg-3"><StatCard icon={GiWheat} label="Farmers onboard" value={50200} suffix="+" /></div>
          <div className="col-6 col-lg-3"><StatCard icon={FiCamera} label="Diseases detected" value={1284} accent="accent" /></div>
          <div className="col-6 col-lg-3"><StatCard icon={FiTrendingUp} label="Avg. yield increase" value={18} suffix="%" /></div>
          <div className="col-6 col-lg-3"><StatCard icon={FiShoppingBag} label="Marketplace GMV (₹)" value={4.8} decimals={1} suffix="M" accent="accent" /></div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="section-eyebrow">Why farmers switch</div>
            <h2 className="font-display mt-2 mb-4" style={{ fontSize: "2rem", fontWeight: 700 }}>Decisions backed by data, not guesswork</h2>
            {[
              "Catch disease days before it's visible to the eye",
              "Water only what your soil actually needs",
              "Sell at fair prices without a middleman",
              "Plan cash flow with realistic cost and yield estimates",
            ].map((b) => (
              <div className="d-flex align-items-start gap-2 mb-3" key={b}>
                <span className="d-flex align-items-center justify-content-center flex-shrink-0 mt-1" style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--clr-primary)" }}>
                  <span style={{ color: "#fff", fontSize: "0.7rem" }}>✓</span>
                </span>
                <span style={{ fontSize: "0.95rem" }}>{b}</span>
              </div>
            ))}
          </div>
          <div className="col-lg-6">
            <Card className="p-4">
              <h6 className="section-eyebrow mb-3">Yield Prediction — Kharif '26</h6>
              <div className="d-flex align-items-end gap-2" style={{ height: 160 }}>
                {[42, 58, 61, 76, 88, 63].map((v, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${v}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.08 }}
                    style={{ flex: 1, background: i === 4 ? "var(--clr-accent)" : "var(--clr-primary)", borderRadius: "8px 8px 0 0" }}
                  />
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-5" style={{ background: "var(--clr-bg-alt)" }}>
        <div className="container py-4">
          <FadeIn className="text-center mb-5">
            <div className="section-eyebrow">Voices from the field</div>
            <h2 className="font-display mt-2" style={{ fontSize: "2rem", fontWeight: 700 }}>Trusted by farmers across India</h2>
          </FadeIn>
          <div className="row g-4">
            {TESTIMONIALS.map((t, i) => (
              <div className="col-12 col-md-4" key={t.name}>
                <FadeIn delay={i * 0.08}>
                  <Card className="h-100">
                    <p style={{ fontSize: "0.92rem", fontStyle: "italic" }}>&ldquo;{t.quote}&rdquo;</p>
                    <div className="d-flex align-items-center gap-2 mt-3">
                      <div className="d-flex align-items-center justify-content-center font-mono" style={{ width: 38, height: 38, borderRadius: "50%", background: "var(--clr-primary)", color: "#fff", fontWeight: 700 }}>
                        {t.name[0]}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "0.88rem" }}>{t.name}</div>
                        <div className="text-soft" style={{ fontSize: "0.76rem" }}>{t.role}</div>
                      </div>
                    </div>
                  </Card>
                </FadeIn>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container py-5">
        <FadeIn className="text-center mb-5">
          <div className="section-eyebrow">Questions</div>
          <h2 className="font-display mt-2" style={{ fontSize: "2rem", fontWeight: 700 }}>Frequently asked</h2>
        </FadeIn>
        <div className="d-flex flex-column gap-3" style={{ maxWidth: 720, margin: "0 auto" }}>
          {FAQS.map((f) => <FaqItem key={f.q} {...f} />)}
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-5">
        <div
          className="text-center position-relative overflow-hidden"
          style={{ background: "var(--clr-primary)", borderRadius: 32, padding: "3.5rem 2rem" }}
        >
          <h2 className="font-display" style={{ color: "#fff", fontSize: "2rem", fontWeight: 700 }}>Ready to grow smarter?</h2>
          <p style={{ color: "rgba(255,255,255,0.85)", maxWidth: 460, margin: "0.75rem auto 1.5rem" }}>
            Join thousands of farmers already using AgriSense AI to protect their crops and their income.
          </p>
          <Button variant="accent" as={Link} to="/register" icon={FiArrowRight} iconPosition="right">Create Your Free Account</Button>
        </div>
      </section>
    </div>
  );
}
