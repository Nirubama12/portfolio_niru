import { useEffect, useRef, useState, type ReactNode } from "react";

/** true once the element has scrolled into view (works for elements taller than the viewport). */
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

/** A <section> that fades up when scrolled into view. */
export function Section({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  const { ref, visible } = useInView<HTMLElement>();
  return (
    <section id={id} ref={ref} className={`section container reveal ${visible ? "visible" : ""} ${className}`}>
      {children}
    </section>
  );
}

/** Section heading: mono "02 / slug" eyebrow, sentence-case title and a short description. */
export function SecHead({ title, index, slug, desc }: { title: ReactNode; index: string; slug: string; desc: ReactNode }) {
  return (
    <div className="sec-head">
      <div className="sec-title">
        <span className="sec-eyebrow">{index} / {slug}</span>
        <h2>{title}</h2>
      </div>
      <p className="sec-desc">{desc}</p>
    </div>
  );
}
