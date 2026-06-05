type FAQItemProps = {
  question: string;
  answer: string;
};

export function FAQItem({ question, answer }: FAQItemProps) {
  return (
    <details className="group rounded-2xl border border-white bg-white/90 p-5 shadow-card ring-1 ring-slate-200/70">
      <summary className="cursor-pointer list-none text-base font-bold text-ink">
        <span className="flex items-center justify-between gap-4">
          {question}
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-blue-50 text-ocean transition group-open:rotate-45">
            +
          </span>
        </span>
      </summary>
      <p className="mt-4 leading-7 text-slate-600">{answer}</p>
    </details>
  );
}
