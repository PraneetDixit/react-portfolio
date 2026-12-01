import { useEffect, useRef } from "react";
import "./CursorGlow.css";

// Soft circle that follows the mouse across whichever section contains it.
export default function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const glow = ref.current;
    const area = glow.parentElement;
    let pointer = null;

    const place = () => {
      const box = area.getBoundingClientRect();
      const x = pointer.x - box.left;
      const y = pointer.y - box.top;
      glow.style.transform = `translate(${x}px, ${y}px)`;
    };
    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      pointer = { x: e.clientX, y: e.clientY };
      // Appear at the cursor rather than sliding in from the last position.
      const entering = !glow.classList.contains("visible");
      if (entering) glow.style.transition = "none";
      place();
      if (entering) {
        glow.getBoundingClientRect();
        glow.style.transition = "";
        glow.classList.add("visible");
      }
    };
    const onLeave = () => {
      pointer = null;
      glow.classList.remove("visible");
    };
    // Scrolling moves the section under a stationary cursor.
    const onScroll = () => pointer && place();

    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <div ref={ref} className="cursorGlow" aria-hidden="true" />;
}
