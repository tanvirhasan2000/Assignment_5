import { useState } from "react";

interface TechIconProps {
  src: string;
  name: string;
  className?: string;
}

export default function TechIcon({ src, name, className = "h-8 w-8" }: TechIconProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span
        className={`grid place-items-center rounded-lg bg-slate-100 text-sm font-bold text-slate-500
           ${className}`}
        aria-hidden="true"
      >
        {name.charAt(0)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} logo`}
      className={`object-contain ${className}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
