import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -300, y: -300 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [visible]);

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate3d(${pos.x - 90}px, ${pos.y - 90}px, 0)`,
      }}
      className={`pointer-events-none fixed left-0 top-0 z-50 hidden h-[180px] w-[180px] rounded-full bg-[radial-gradient(circle,rgba(254,1,154,0.38)_0%,rgba(190,255,225,0.45)_55%,transparent_75%)] blur-[28px] transition-opacity duration-300 md:block motion-reduce:hidden ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
