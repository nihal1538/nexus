import { useState } from "react";

/**
 * Pure CSS 3D Tilt wrapper (zero WebGL overhead).
 */
export default function TiltCard({ children, className = "", maxTilt = 10 }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, scale: 1, glowX: 50, glowY: 50 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: Number((-(py - 0.5) * maxTilt * 2).toFixed(2)),
      rotateY: Number(((px - 0.5) * maxTilt * 2).toFixed(2)),
      scale: 1.015,
      glowX: Math.round(px * 100),
      glowY: Math.round(py * 100),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, scale: 1, glowX: 50, glowY: 50 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${tilt.scale}, ${tilt.scale}, ${tilt.scale})`,
        transition: "transform 160ms ease-out",
        willChange: "transform",
        transformStyle: "preserve-3d",
      }}
      className={`relative ${className}`}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 hover:opacity-100 transition-opacity duration-200"
        style={{
          background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(255,255,255,0.22), transparent 55%)`,
        }}
      />
    </div>
  );
}
