import { steps } from "@/lib/constants";
import { StepCard } from "./StepCard";

export function HowItWorks() {
  return (
    <section className="bg-[linear-gradient(180deg,#ffffff_0%,#f5fbff_100%)] py-20 sm:py-24" id="how-it-works">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase text-mint">How it works</p>
          <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
            A simple flow from study chaos to a clear plan.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <StepCard index={index} key={step.title} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}
