"use client";

export type PlanAudience = "home" | "business";

type PlanAudienceToggleProps = {
  value: PlanAudience;
  onChange: (value: PlanAudience) => void;
  homeLabel: string;
  businessLabel: string;
};

export default function PlanAudienceToggle({
  value,
  onChange,
  homeLabel,
  businessLabel,
}: PlanAudienceToggleProps) {
  return (
    <div
      role="group"
      aria-label={`${homeLabel} / ${businessLabel}`}
      className="inline-flex rounded-full border border-gray-200 bg-gray-100 p-1"
    >
      {(
        [
          { id: "home", label: homeLabel },
          { id: "business", label: businessLabel },
        ] as const
      ).map((option) => {
        const active = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={`min-h-10 rounded-full px-5 text-sm font-semibold transition-colors ${
              active
                ? "bg-gray-950 text-white shadow-sm"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
