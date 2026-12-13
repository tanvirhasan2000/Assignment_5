interface LogoProps {
  collapseName?: boolean;
}
export default function Logo({ collapseName = false }: LogoProps) {
  return (
    <a href="#home" className="flex items-center gap-2" aria-label="Dev Stack home">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-gradient text-xs font-bold text-white">
        DS
      </span>
      
      <span
        className={`text-xl font-bold tracking-tight ${collapseName ? "hidden min-[400px]:inline" : ""}`}
      >
        Dev <span className="text-brand-gradient">Stack</span>
      </span>
    </a>
  );
}
