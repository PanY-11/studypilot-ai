import { features } from "@/lib/constants";
import { FeatureCard } from "./FeatureCard";

export function Features() {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-20 sm:py-24" id="features">
      <div className="section-shell">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase text-ocean">Features</p>
          <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
            Everything a student needs to study with less guesswork.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            From planning to review, StudyPilot keeps the next best study action
            visible and easy to start.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
