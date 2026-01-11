export default function ProgressBar({ value = 0, max = 100, label, colorClass="bg-neutral-800", porcentaje=true }) {
    const pct = Math.max(0, Math.min(100, (value / max) * 100));
  
    return (
      <div className="w-full">
        {label && <div className="mb-1 text-sm text-gray-600">{label}</div>}
        <div
          className="w-full h-3 bg-gray-200 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-label={label || "Progreso"}
        >
          <div
            className={`h-full ${colorClass} transition-all duration-300 ease-out`}
            style={{ width: `${pct}%` }}
          />
        </div>
        {porcentaje && <div className="mt-1 text-xs text-gray-500">{Math.round(pct)}%</div>}
      </div>
    );
  }