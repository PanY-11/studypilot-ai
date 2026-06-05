import { ArrowRight, CheckCircle2 } from "lucide-react";
import { dashboardPrompts, dashboardTasks, heroStats } from "@/lib/constants";
import { Button } from "./Button";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-[radial-gradient(circle_at_18%_15%,rgba(37,99,235,0.20),transparent_28rem),radial-gradient(circle_at_82%_20%,rgba(20,184,166,0.20),transparent_24rem),linear-gradient(135deg,#ffffff_0%,#eef6ff_48%,#f7fffb_100%)]"
      id="hero"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent" />
      <div className="section-shell grid min-h-[calc(100vh-4rem)] items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_0.92fr]">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700 shadow-sm backdrop-blur">
            <CheckCircle2 size={16} />
            Built for smarter study routines
          </div>
          <h1 className="text-4xl font-black leading-tight text-ink sm:text-5xl lg:text-6xl">
            AI study support that keeps students on track.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            StudyPilot AI turns deadlines, notes, and goals into clear study
            plans, quick summaries, practice quizzes, and review reminders.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#hero">
              Start learning <ArrowRight className="ml-2" size={18} />
            </Button>
            <Button href="#study-preview" variant="secondary">
              View study cockpit
            </Button>
          </div>
        </div>

        <div className="relative" id="study-preview">
          <div className="absolute -left-8 top-8 h-28 w-28 rounded-full bg-mint/30 blur-3xl" />
          <div className="absolute -right-8 bottom-8 h-32 w-32 rounded-full bg-blue-500/30 blur-3xl" />
          <div className="relative rounded-3xl border border-white/80 bg-white/75 p-4 shadow-soft backdrop-blur-xl sm:p-5">
            <div className="rounded-2xl bg-gradient-to-br from-ink via-slate-900 to-blue-950 p-4 text-white shadow-inner sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-300">Today&apos;s cockpit</p>
                  <h2 className="mt-1 text-xl font-bold">Biology midterm prep</h2>
                </div>
                <div className="rounded-xl bg-white/10 px-3 py-2 text-sm font-semibold ring-1 ring-white/10">
                  4 days left
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {heroStats.map((stat) => (
                  <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10" key={stat.label}>
                    <p className="text-lg font-bold">{stat.value}</p>
                    <p className="mt-1 text-xs text-slate-300">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_0.8fr]">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Study queue</h3>
                  <span className="text-xs font-semibold text-slate-500">
                    AI sorted
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  {dashboardTasks.map((task) => (
                    <div
                      className="flex items-center justify-between gap-3 rounded-xl bg-white p-3 shadow-sm"
                      key={task.title}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`h-3 w-3 rounded-full ${task.color}`} />
                        <span className="text-sm font-medium text-slate-700">
                          {task.title}
                        </span>
                      </div>
                      <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
                        {task.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm">
                <h3 className="font-semibold">AI prompts</h3>
                <div className="mt-4 space-y-3">
                  {dashboardPrompts.map((prompt) => (
                    <div
                      className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-sm"
                      key={prompt.text}
                    >
                      <prompt.icon className="mt-0.5 text-ocean" size={18} />
                      <p className="text-sm font-medium text-slate-700">
                        {prompt.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
