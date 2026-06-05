import { pricingPlans } from "@/lib/constants";
import { PricingCard } from "./PricingCard";

export function Pricing() {
  return (
    <section className="bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.10),transparent_28rem),linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] py-20 sm:py-24" id="pricing">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase text-ocean">Pricing</p>
          <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
            Plans for every kind of study week.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Start simple, then upgrade when you need deeper exam support.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
