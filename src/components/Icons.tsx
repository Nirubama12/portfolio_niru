type P = { size?: number };
const s = (size: number) => ({
  width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true,
});

export const ArrowRight = ({ size = 14 }: P) => (<svg {...s(size)} className="arrow"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const ArrowUpRight = ({ size = 14 }: P) => (<svg {...s(size)}><path d="M7 17 17 7M8 7h9v9" /></svg>);
export const SunIcon = ({ size = 16 }: P) => (<svg {...s(size)}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>);
export const MoonIcon = ({ size = 16 }: P) => (<svg {...s(size)}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>);

