import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  id: string;
  kicker: string;
  title: ReactNode;
  center?: boolean;
  head?: (heading: ReactNode) => ReactNode;
  children: ReactNode;
};

/** Hook: true once the element has scrolled into view. */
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
      // threshold 0 + negative bottom margin works for sections taller than the viewport
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

/** A page section with a kicker + large heading that fades in on scroll. */
export default function Section({ id, kicker, title, center, head, children }: Props) {
  const { ref, visible } = useInView<HTMLElement>();
  const heading = (
    <div className={`section-head ${center ? "center" : ""}`}>
      <span className="kicker">{kicker}</span>
      <h2 className="section-title">{title}</h2>
    </div>
  );
  return (
    <section id={id} ref={ref} className={`section container reveal ${visible ? "visible" : ""}`}>
      {head ? head(heading) : heading}
      {children}
    </section>
  );
}
