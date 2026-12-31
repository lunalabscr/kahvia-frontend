"use client";

interface OptionPillsProps<Value extends string> {
  label: string;
  /** Hides the label from view, for cards where the options speak for themselves. */
  hideLabel?: boolean;
  options: { value: Value; label: string }[];
  selected: Value;
  onSelect: (value: Value) => void;
}

export default function OptionPills<Value extends string>({
  label,
  hideLabel = false,
  options,
  selected,
  onSelect,
}: OptionPillsProps<Value>) {
  return (
    <div role="group" aria-label={label}>
      {!hideLabel && <div className="mb-3 font-bold">{label}</div>}
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === selected}
            onClick={() => onSelect(option.value)}
            className="min-h-12 desk:min-h-[42px] rounded-full border-2 border-dt-espresso px-[17px] font-bold whitespace-nowrap text-dt-espresso aria-pressed:bg-dt-espresso aria-pressed:text-dt-cream"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
