'use client';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Footer from './Footer';

gsap.registerPlugin(ScrollTrigger);

export default function FooterReveal({ children }) {
  const section = useRef(null);
  const footer = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "bottom bottom",
          end: "bottom+=100% bottom",
          scrub: true,
          pin: true,
          anticipatePin: 1,
        }
      });

      // Slide footer upward reveal
      tl.fromTo(
        footer.current,
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, ease: "power4.out" }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} className="relative">
      {/* Page content */}
      <div className="bg-white text-black">{children}</div>

      {/* Footer (revealed from underneath) */}
      <div ref={footer} className="absolute bottom-0 left-0 w-full">
        <Footer />
      </div>
    </section>
  );
}