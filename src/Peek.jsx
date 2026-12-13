import { useEffect, useRef, useState } from "react";

const corners = ["br", "bl", "tr", "tl"];

export default function Peek() {
  const [corner, setCorner] = useState("br");
  const [show, setShow] = useState(false);
  const [look, setLook] = useState("c");
  const last = useRef("br");

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    const cycle = () => {
      if (document.hidden) return later(cycle, 4000);
      const opts = corners.filter((c) => c !== last.current);
      const c = opts[Math.floor(Math.random() * opts.length)];
      last.current = c;
      setLook("c");
      setCorner(c);
      later(() => setShow(true), 60);
      later(() => setLook("l"), 600);
      later(() => setLook("r"), 1500);
      later(() => setLook("c"), 2400);
      later(() => setShow(false), 3800);
      later(cycle, 10000 + Math.random() * 6000);
    };

    later(cycle, 2000);
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div key={corner} className={`peek ${corner}${show ? " show" : ""}`} aria-hidden="true">
      <div className="peek-in">
        <img src="/char-head.webp" alt="" decoding="async" />
        <img className={`eye${look === "c" ? " on" : ""}`} src="/pupil-center.webp" alt="" />
        <img className={`eye${look === "l" ? " on" : ""}`} src="/pupil-left.webp" alt="" />
        <img className={`eye${look === "r" ? " on" : ""}`} src="/pupil-right.webp" alt="" />
      </div>
    </div>
  );
}
