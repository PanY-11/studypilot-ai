import {
  BadgeCheck,
  BarChart3,
  BookOpenCheck,
  BrainCircuit,
  CalendarClock,
  ClipboardCheck,
  Focus,
  GraduationCap,
  MessageSquareText,
  NotebookTabs,
  Sparkles,
  TimerReset
} from "lucide-react";

export const navItems = [
  { label: "Overview", href: "#hero" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" }
];

export const features = [
  {
    icon: CalendarClock,
    title: "AI Study Planner",
    description:
      "Turn classes, exams, and goals into a clear weekly plan that adjusts around your workload."
  },
  {
    icon: NotebookTabs,
    title: "Smart Notes",
    description:
      "Summarize messy notes into study guides, key terms, examples, and quick review cards."
  },
  {
    icon: ClipboardCheck,
    title: "Quiz Generator",
    description:
      "Create practice questions from your material so you can check understanding before test day."
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description:
      "See what is finished, what needs review, and which subjects need more attention."
  },
  {
    icon: Focus,
    title: "Focus Sessions",
    description:
      "Plan distraction-free study blocks with task prompts, timers, and break reminders."
  },
  {
    icon: BookOpenCheck,
    title: "Exam Review Assistant",
    description:
      "Build focused review plans from deadlines, weak spots, and the topics most likely to matter."
  }
];

export const steps = [
  {
    icon: GraduationCap,
    title: "Add your goals",
    description:
      "Enter courses, deadlines, chapters, or exam dates. StudyPilot organizes the details."
  },
  {
    icon: BrainCircuit,
    title: "Get a smart plan",
    description:
      "AI breaks your workload into daily tasks, review sessions, and quiz checkpoints."
  },
  {
    icon: BadgeCheck,
    title: "Study and improve",
    description:
      "Follow your plan, review your notes, take quizzes, and track progress as you go."
  }
];

export const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    description: "For exploring AI-powered study planning at your own pace.",
    features: ["3 study plans/month", "Basic note summaries", "5 AI quizzes/month"],
    cta: "Start free",
    highlighted: false
  },
  {
    name: "Pro",
    price: "$12",
    description: "For students who want reliable planning, notes, and quizzes.",
    features: [
      "Unlimited study plans",
      "Smart notes and flashcards",
      "Unlimited quiz generation",
      "Progress insights"
    ],
    cta: "Choose Pro",
    highlighted: true
  },
  {
    name: "Premium",
    price: "$24",
    description: "For demanding semesters, exams, and deeper review support.",
    features: [
      "Everything in Pro",
      "Exam review assistant",
      "Priority AI responses",
      "Advanced analytics",
      "Custom study templates"
    ],
    cta: "Go Premium",
    highlighted: false
  }
];

export const faqs = [
  {
    question: "What is StudyPilot AI?",
    answer:
      "StudyPilot AI is a learning assistant that helps students plan study time, summarize notes, generate quizzes, and track review progress."
  },
  {
    question: "Is it for high school or college students?",
    answer:
      "It is designed for both. The workflow works well for homework, lectures, exams, test prep, and semester planning."
  },
  {
    question: "Can it generate quizzes from my notes?",
    answer:
      "Yes. The quiz feature can create practice questions from notes, topics, or study goals so students can test recall."
  },
  {
    question: "Does the site include login, payments, or a database?",
    answer:
      "This first version is a static marketing website only. It does not connect to login, payments, or a database."
  },
  {
    question: "Will it work on mobile?",
    answer:
      "Yes. The layout is responsive and adapts for phones, tablets, laptops, and desktop screens."
  }
];

export const heroStats = [
  { label: "Weekly plan", value: "92%" },
  { label: "Quiz score", value: "84%" },
  { label: "Focus time", value: "6.5h" }
];

export const dashboardTasks = [
  { title: "Review biology notes", status: "Today", color: "bg-mint" },
  { title: "Generate algebra quiz", status: "Next", color: "bg-ocean" },
  { title: "Draft history flashcards", status: "Fri", color: "bg-sun" }
];

export const dashboardPrompts = [
  { icon: Sparkles, text: "Create a 30-minute cram plan" },
  { icon: MessageSquareText, text: "Explain weak topics simply" },
  { icon: TimerReset, text: "Schedule spaced review" }
];
