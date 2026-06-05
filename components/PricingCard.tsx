import { Check } from "lucide-react";
import { Button } from "./Button";

type PricingCardProps = {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
};

export function PricingCard({
  name,
  price,
  description,
  features,
  cta,
  highlighted
}: PricingCardProps) {
  return (
    <article
      className={`rounded-2xl border p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-soft ${
        highlighted
          ? "border-blue-300 bg-gradient-to-br from-ink via-slate-900 to-blue-950 text-white shadow-glow"
          : "border-white bg-white/90 text-ink ring-1 ring-slate-200/70"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl font-bold">{name}</h3>
        {highlighted ? (
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-blue-100 ring-1 ring-white/10">
            Popular
          </span>
        ) : null}
      </div>
      <div className="mt-6 flex items-end gap-1">
        <span className="text-4xl font-bold">{price}</span>
        <span
          className={`pb-1 text-sm ${
            highlighted ? "text-slate-300" : "text-slate-500"
          }`}
        >
          /month
        </span>
      </div>
      <p
        className={`mt-4 leading-7 ${
          highlighted ? "text-slate-300" : "text-slate-600"
        }`}
      >
        {description}
      </p>
      <ul className="mt-6 space-y-3">
        {features.map((feature) => (
          <li className="flex gap-3 text-sm" key={feature}>
            <Check
              className={highlighted ? "text-mint" : "text-ocean"}
              size={18}
            />
            <span className={highlighted ? "text-slate-200" : "text-slate-700"}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
      <Button
        className="mt-8 w-full"
        href="#"
        variant={highlighted ? "secondary" : "primary"}
      >
        {cta}
      </Button>
    </article>
  );
}
