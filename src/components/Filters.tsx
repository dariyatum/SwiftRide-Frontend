import type { BusType, TimeSlot } from "@/services/api";

const TIMES: { value: TimeSlot; label: string }[] = [
  { value: "morning", label: "Morning (6 am – noon)" },
  { value: "afternoon", label: "Afternoon (noon – 6 pm)" },
  { value: "evening", label: "Evening (after 6 pm)" },
];
const TYPES: BusType[] = ["Standard", "Premium"];

type Props = {
  times: TimeSlot[];
  types: BusType[];
  onTimes: (v: TimeSlot[]) => void;
  onTypes: (v: BusType[]) => void;
};

const toggle = <T,>(list: T[], value: T) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm text-muted">
      <input type="checkbox" className="size-4 accent-primary" checked={checked} onChange={onChange} />
      {label}
    </label>
  );
}

export default function Filters({ times, types, onTimes, onTypes }: Props) {
  return (
    <aside className="card">
      <h2 className="text-xl">Refine your ride</h2>

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold">Departure time</legend>
        {TIMES.map((t) => (
          <Check key={t.value} label={t.label} checked={times.includes(t.value)} onChange={() => onTimes(toggle(times, t.value))} />
        ))}
      </fieldset>

      <fieldset className="mt-8">
        <legend className="text-sm font-semibold">Bus type</legend>
        <Check label="All shuttles" checked={types.length === 0} onChange={() => onTypes([])} />
        {TYPES.map((t) => (
          <Check key={t} label={t} checked={types.includes(t)} onChange={() => onTypes(toggle(types, t))} />
        ))}
      </fieldset>

      <p className="mt-8 flex gap-3 text-sm font-semibold text-primary">
        <span>Price range</span>
        <span>$19 – $69</span>
      </p>
    </aside>
  );
}