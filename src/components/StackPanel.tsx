import type { Technology } from "../types/technology";
import TechIcon from "./TechIcon";

interface StackPanelProps {
  stack: Technology[];
  onRemove: (technology: Technology) => void;
  onRemoveAll: () => void;
}

export default function StackPanel({ stack, onRemove, onRemoveAll }: StackPanelProps) {
  const isEmpty = stack.length === 0;

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-bold">Your Stack</h3>
      <p className="mt-1 text-sm text-slate-400">
        {isEmpty ? "No technologies selected yet." : `${stack.length} Technology Selected`}
      </p>

      {isEmpty ? (
        <div className="mt-4 rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-400">
          Your stack is empty.
        </div>
      ) : (
        <>
          <ul className="mt-4 grid grid-cols-1 gap-2">
            {stack.map((tech) => (
              <li
                key={tech.id}
                className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-2"
              >
                <TechIcon src={tech.icon} name={tech.name} className="h-7 w-7 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{tech.name}</p>
                  <p className="text-[10px] text-slate-400">{tech.category}</p>
                </div>
                
                <button
                  type="button"
                  onClick={() => onRemove(tech)}
                  aria-label={`Remove ${tech.name} from stack`}
                  className="rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onRemoveAll}
            className="mt-6 w-full rounded-lg border border-red-200 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
          >
            Remove All
          </button>
        </>
      )}
    </aside>
  );
}
