import React, { useRef, useState } from "react";

export function TiltCard({
  as: Component = "div",
  className = "",
  maxTilt = 9,
  children,
  style = {},
  ...rest
}) {
  const cardRef = useRef(null);
  const [pressed, setPressed] = useState(false);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width; // 0 .. 1
    const py = y / rect.height; // 0 .. 1

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);
    const shadowX = (0.5 - px) * 28;
    const shadowY = (0.5 - py) * 28;

    el.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--sx", `${shadowX.toFixed(1)}px`);
    el.style.setProperty("--sy", `${shadowY.toFixed(1)}px`);
    el.classList.add("is-tilting");
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    setPressed(false);
    el.classList.remove("is-tilting");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--sx", "0px");
    el.style.setProperty("--sy", "0px");
  };

  const handlePointerDown = () => setPressed(true);
  const handlePointerUp = () => setPressed(false);

  return (
    <Component
      ref={cardRef}
      className={`tilt-card ${pressed ? "is-pressed" : ""} ${className}`.trim()}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      {...rest}
    >
      <span className="tilt-cursor-shadow" aria-hidden="true" />
      <span className="tilt-cursor-sheen" aria-hidden="true" />
      <div className="tilt-card-inner">{children}</div>
    </Component>
  );
}
