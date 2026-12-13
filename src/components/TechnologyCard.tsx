import type { Technology } from "../types/technology";
import TechIcon from "./TechIcon";

interface TechnologyCardProps {
  technology: Technology;
  isAdded: boolean;
  onAdd: (technology: Technology) => void;
}

const tones = {
  sky: "bg-sky-50 text-sky-600",
  emerald: "bg-emerald-50 text-emerald-600",
  orange: "bg-orange-50 text-orange-600",
  red: "bg-red-50 text-red-600",
  amber: "bg-amber-50 text-amber-600",
  teal: "bg-teal-50 text-teal-600",
};

const badgeTone: Record<string, keyof typeof tones> = {
  Versatile: "emerald",
  Standard: "emerald",
  Fast: "orange",
  Cache: "red",
  Robust: "red",
  Ubiquitous: "amber",
  Modern: "teal",
};

export default function TechnologyCard({ technology, isAdded, onAdd }: TechnologyCardProps) {
  const { name, category, description, icon, rating, difficulty, badge } = technology;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <TechIcon src={icon} name={name} />
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${tones[badgeTone[badge] ?? "sky"]}`}
        >
          {badge}
        </span>
      </div>

      <h3 className="mt-3 text-lg font-bold">{name}</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-500">{description}</p>

      <div className="mt-auto pt-4">
        <div className="flex items-center
         justify-between gap-2 border-t 
         border-slate-100 pt-3 text-xs">
          <span className="rounded bg-slate-100 px-2 py-1 font-medium text-slate-600">
            {category}
          </span>
          <span className="text-slate-500">{difficulty}</span>
          <span className="flex items-center gap-1 font-semibold text-slate-700">
            <span className="text-amber-400" aria-hidden="true">
              ★
            </span>
            {rating.toFixed(1)}
          </span>
        </div>

        <button
          type="button"
          disabled={isAdded}
          onClick={() => onAdd(technology)}
          className="mt-4 w-full rounded-lg bg-slate-900 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
        >
          {isAdded ? "✓ Added to Stack" : "Add to Stack"}
        </button>
      </div>
    </article>
  );
}
