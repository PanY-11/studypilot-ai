import { faqs } from "@/lib/constants";
import { FAQItem } from "./FAQItem";

export function FAQ() {
  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-20 sm:py-24" id="faq">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase text-mint">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
              Questions before takeoff?
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              A quick pass through the basics for students, parents, and teams.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} {...faq} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
