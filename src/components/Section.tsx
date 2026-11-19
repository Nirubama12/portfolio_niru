import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  id: string;
  number: string;
  title: string;
  center?: boolean;
  className?: string;
  children: ReactNode;
};

/** A page section with a numbered heading that fades in when scrolled into view. */
export default function Section({ id, number, title, center, className = "", children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // threshold 0 + negative bottom margin: works even for sections taller than the viewport
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`section container reveal ${visible ? "visible" : ""} ${className}`}
    >
      <h2 className={`section-title ${center ? "center" : ""}`}>
        <span className="mono">{number}.</span> {title}
      </h2>
      {children}
    </section>
  );
}
