interface Props {
  value: number
  onChange: (value: number) => void
}

export function RadiusSlider({ value, onChange }: Props) {
  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-slate-800 border-b border-slate-700">
      <span className="text-xs text-slate-400 shrink-0">Radius</span>
      <input
        type="range"
        min={50}
        max={500}
        step={50}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 accent-sky-500"
      />
      <span className="text-xs text-sky-400 w-16 text-right shrink-0">{value} m</span>
    </div>
  )
}
