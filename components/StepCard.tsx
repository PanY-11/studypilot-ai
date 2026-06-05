import type { LucideIcon } from "lucide-react";

type StepCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
};

export function StepCard({
  icon: Icon,
  title,
  description,
  index
}: StepCardProps) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-white bg-white/90 p-6 shadow-card ring-1 ring-slate-200/70">
      <span className="absolute right-5 top-5 text-5xl font-black text-blue-50">
        0{index + 1}
      </span>
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-teal-50 to-blue-50 text-mint shadow-sm">
        <Icon size={24} />
      </div>
      <h3 className="mt-6 text-xl font-bold text-ink">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </article>
  );
}
