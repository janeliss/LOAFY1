import { useLayoutEffect, useMemo, useRef, useState } from "react";
import "./index.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Product = { name: string; desc: string; badge: string };

const PRODUCTS: Product[] = [
  { name: "Classic Sourdough", desc: "Flour • Water • Salt • Time", badge: "OG" },
  { name: "Honey Oat", desc: "Whole oats • Honey • Sea salt", badge: "Cozy" },
  { name: "Multigrain", desc: "Seeds • Whole grains • Fiber", badge: "Power" },
];

export default function App() {
  const root = useRef<HTMLDivElement | null>(null);

  // Refs for GSAP targets
  const navRef = useRef<HTMLElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const heroTitleRef = useRef<HTMLHeadingElement | null>(null);
  const heroSubRef = useRef<HTMLParagraphElement | null>(null);
  const heroBtnsRef = useRef<HTMLDivElement | null>(null);
  const heroVisualRef = useRef<HTMLDivElement | null>(null);

  const productsRef = useRef<HTMLElement | null>(null);

  const ovenWrapRef = useRef<HTMLElement | null>(null);
  const ovenDoorRef = useRef<HTMLDivElement | null>(null);
  const ovenGlowRef = useRef<HTMLDivElement | null>(null);
  const steamRef = useRef<HTMLDivElement | null>(null);
  const baguetteRef = useRef<HTMLDivElement | null>(null);

  const [ovenOpen, setOvenOpen] = useState(false);

  const ovenLabel = useMemo(
    () => (ovenOpen ? "Can you smell the bread?" : "Tap to open the oven"),
    [ovenOpen]
  );

  useLayoutEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      // --- Initial page intro ---
      gsap.set([navRef.current, heroTitleRef.current, heroSubRef.current, heroBtnsRef.current], {
        opacity: 0,
        y: 12,
      });

      gsap.set(heroVisualRef.current, { opacity: 0, scale: 0.98 });

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .to(navRef.current, { opacity: 1, y: 0, duration: 0.55 })
        .to(heroTitleRef.current, { opacity: 1, y: 0, duration: 0.55 }, "-=0.25")
        .to(heroSubRef.current, { opacity: 1, y: 0, duration: 0.55 }, "-=0.35")
        .to(heroBtnsRef.current, { opacity: 1, y: 0, duration: 0.55 }, "-=0.4")
        .to(heroVisualRef.current, { opacity: 1, scale: 1, duration: 0.7 }, "-=0.55");

      // --- Hero parallax (subtle) ---
      if (heroRef.current && heroVisualRef.current) {
        gsap.to(heroVisualRef.current, {
          y: 18,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // --- Product cards reveal on scroll ---
      const cards = gsap.utils.toArray<HTMLElement>(".productCard");
      gsap.set(cards, { opacity: 0, y: 18 });

      ScrollTrigger.batch(cards, {
        start: "top 85%",
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
          }),
      });

      // --- Oven: baseline states (closed) ---
      gsap.set(ovenDoorRef.current, { rotateX: 0, transformOrigin: "top center" });
      gsap.set(ovenGlowRef.current, { opacity: 0 });
      gsap.set(steamRef.current, { opacity: 0 });
      gsap.set(baguetteRef.current, { opacity: 0, y: 6 });

      // --- Oven hover micro-interaction (optional feel) ---
      if (ovenWrapRef.current) {
        gsap.to(ovenWrapRef.current, {
          y: -2,
          duration: 0.35,
          ease: "power2.out",
          paused: true,
          scrollTrigger: {
            trigger: ovenWrapRef.current,
            start: "top 95%",
            end: "bottom 70%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  // Oven open/close animation timeline
  useLayoutEffect(() => {
    const door = ovenDoorRef.current;
    const glow = ovenGlowRef.current;
    const steam = steamRef.current;
    const baguette = baguetteRef.current;

    if (!door || !glow || !steam || !baguette) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (ovenOpen) {
      tl.to(door, { rotateX: 78, duration: 0.65 }, 0)
        .to(glow, { opacity: 1, duration: 0.45 }, 0.1)
        .to(steam, { opacity: 1, duration: 0.35 }, 0.2)
        .to(baguette, { opacity: 1, y: 0, duration: 0.45 }, 0.25)
        .fromTo(
          steam.querySelectorAll(".steamPuff"),
          { y: 6, opacity: 0 },
          { y: -26, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power2.out" },
          0.25
        )
        .to(
          steam.querySelectorAll(".steamPuff"),
          { y: -50, opacity: 0, duration: 1.0, stagger: 0.08, ease: "power1.in" },
          0.75
        );
    } else {
      tl.to(steam, { opacity: 0, duration: 0.2 }, 0)
        .to(baguette, { opacity: 0, y: 6, duration: 0.25 }, 0)
        .to(glow, { opacity: 0, duration: 0.25 }, 0.05)
        .to(door, { rotateX: 0, duration: 0.55, ease: "power3.inOut" }, 0.05);
    }

    return () => {
      tl.kill();
    };
  }, [ovenOpen]);

  return (
    <div className="page" ref={root}>
      <header className="nav" ref={navRef}>
        <div className="navInner container">
          <div className="logoText">LOAFY*</div>
          <nav className="links">
            <a href="#home">Home</a>
            <a href="#shop">Shop</a>
            <a href="#learn">Learn</a>
            <button className="cta" type="button">
              LOAFY Box
            </button>
          </nav>
        </div>
      </header>

      <main className="container">
        <section className="hero" id="home" ref={heroRef}>
          <div className="heroLeft card">
            <div className="kickers">
              <span className="tag">Whole foods only</span>
              <span className="tag">No additives</span>
              <span className="tag">Small batch</span>
              <span className="tag">Made with time</span>
            </div>

            <h1 ref={heroTitleRef}>Simple Ingredients. Only.</h1>
            <p className="sub" ref={heroSubRef}>
              Wild fermented sourdough made with flour, water, salt, and time. No additives. No shortcuts.
            </p>

            <div className="buttons" ref={heroBtnsRef}>
              <button className="primary" type="button">
                Shop Fresh Loaves
              </button>
              <button className="secondary" type="button">
                Learn the “but why?”
              </button>
            </div>
          </div>

          <div className="heroRight card">
            <div className="heroVisual" ref={heroVisualRef} aria-hidden="true">
              <div className="heroMountains" />
            </div>
            <div className="stickerRow" aria-hidden="true">
              <span className="sticker">flour</span>
              <span className="sticker">water</span>
              <span className="sticker">salt</span>
              <span className="sticker">time</span>
              <span className="sticker">✨ loafy-coded</span>
            </div>
          </div>
        </section>

        <section className="products" id="shop" ref={productsRef}>
          <div className="sectionHead">
            <h2>Featured Loaves</h2>
            <p className="sub">Scroll reveals, smooth + premium. This is GSAP-coded.</p>
          </div>

          <div className="grid">
            {PRODUCTS.map((p) => (
              <div className="productCard" key={p.name}>
                <div className="prodTop">
                  <h3>{p.name}</h3>
                  <span className="badge">{p.badge}</span>
                </div>
                <p className="prodDesc">{p.desc}</p>
                <button className="addBtn" type="button">
                  Add to Box
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="ovenSection" id="learn">
          <div className="ovenContainer">
            <button
              type="button"
              className="oven"
              ref={ovenWrapRef}
              onClick={() => setOvenOpen((v) => !v)}
              aria-label={ovenOpen ? "Close oven" : "Open oven"}
            >
              <div className="ovenBezel" />
              <div className="ovenWindow" />
              <div className="ovenHandle" />

              <div className="ovenInside" aria-hidden="true">
                <div className="steam" ref={steamRef}>
                  <span className="steamPuff s1" />
                  <span className="steamPuff s2" />
                  <span className="steamPuff s3" />
                  <span className="steamPuff s4" />
                </div>

                <div className="baguette" ref={baguetteRef}>
                  <div className="baguetteCrust" />
                  <div className="baguetteScore sc1" />
                  <div className="baguetteScore sc2" />
                  <div className="baguetteScore sc3" />
                </div>

                <div className="ovenGlow" ref={ovenGlowRef} />
              </div>

              <div className="ovenDoor" ref={ovenDoorRef} />
            </button>

            <p className="ovenText">{ovenLabel}</p>
          </div>
        </section>

        <footer className="footer">
          <div className="footerInner">
            <span>© {new Date().getFullYear()} LOAFY*</span>
            <div className="footerLinks">
              <a href="#home">Top</a>
              <a href="#shop">Shop</a>
              <a href="#learn">Learn</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
