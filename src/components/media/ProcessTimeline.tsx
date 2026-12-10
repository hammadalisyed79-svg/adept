import { processSteps } from "@/content/process";

type Props = {
  /** Homepage: short copy only */
  compact?: boolean;
  limit?: number;
  className?: string;
};

export function ProcessTimeline({ compact = false, limit, className = "" }: Props) {
  const steps = limit ? processSteps.slice(0, limit) : processSteps;

  return (
    <div className={className}>
      <ol className="hidden lg:grid lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
        {steps.map((step, i) => (
          <li key={step.number} className="relative flex flex-col">
            {i < steps.length - 1 && (i + 1) % 4 !== 0 && (
              <span
                className="absolute left-8 top-4 right-[-1.5rem] h-px bg-charcoal/15"
                aria-hidden
              />
            )}
            <span className="relative z-10 flex h-8 w-8 items-center justify-center border border-champagne bg-white font-display text-sm text-champagne-deep">
              {step.number}
            </span>
            <h3 className="mt-4 font-display text-xl leading-snug text-charcoal">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
              {compact ? step.short : step.description}
            </p>
          </li>
        ))}
      </ol>

      <ol className="relative space-y-0 border-l border-charcoal/15 pl-6 lg:hidden">
        {steps.map((step) => (
          <li key={step.number} className="relative pb-8 last:pb-0">
            <span
              className="absolute -left-[1.9rem] top-0 flex h-7 w-7 items-center justify-center border border-champagne/50 bg-white font-display text-[0.65rem] text-champagne-deep"
              aria-hidden
            >
              {step.number}
            </span>
            <h3 className="font-display text-xl text-charcoal">{step.title}</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal-muted">
              {compact ? step.short : step.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
