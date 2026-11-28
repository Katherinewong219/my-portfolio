import { BrainCircuitIcon, GoalIcon, RocketIcon } from "lucide-react";
import { TelescopeIcon } from "@/components/icons";

const CARDS = [
  {
    eyebrow: "01",
    title: "Design Strategy",
    desc: "I connect design decisions to business goals, from helping new users get started to supporting growth and fundraising.",
    Icon: TelescopeIcon,
    accent: "var(--accent)",
  },
  {
    eyebrow: "02",
    title: "Fast Iteration",
    desc: "I share work early, use feedback to refine it and give teams clear handoffs.",
    Icon: RocketIcon,
    accent: "var(--text-heading)",
  },
  {
    eyebrow: "03",
    title: "Idea to Launch",
    desc: "I take ideas from early concepts to launch, working across brand, UX, UI and pitch decks.",
    Icon: GoalIcon,
    accent: "var(--accent)",
  },
  {
    eyebrow: "04",
    title: "AI in Design",
    desc: "I use AI to explore ideas and prototype flows so I can test them before development.",
    Icon: BrainCircuitIcon,
    accent: "var(--text-heading)",
  },
];

export function WhatIBring() {
  return (
    <section className="mx-auto w-full max-w-[1273px] px-6 py-24">
      <div className="mx-auto max-w-[720px] text-center">
        <p className="eyebrow mb-4">{"// How I work"}</p>
        <h2 className="font-serif text-[clamp(36px,5vw,64px)] tracking-[-2px] text-[var(--text-heading)]">
          What I bring to{" "}
          <span className="whitespace-nowrap">
            the <span className="italic">table</span>
          </span>
        </h2>
        <p className="mt-4 text-[17px] leading-[1.5] text-[var(--text-body)]">
          How I work with startup teams when there’s a lot to figure out and little time to do it.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((c) => {
          const Icon = c.Icon;
          return (
            <div
              key={c.eyebrow}
              className="flex flex-col gap-4 rounded-[20px] p-7 transition-transform hover:-translate-y-1"
              style={{ backgroundColor: "var(--bg-surface)" }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[13px] text-[var(--text-strong)]">
                  {c.eyebrow}
                </span>
                <Icon style={{ color: c.accent }} className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-[24px] leading-[1.2] tracking-[-0.96px] text-[var(--text-heading)]">
                {c.title}
              </h3>
              <p className="text-[15px] leading-[1.55] text-[var(--text-body)]">
                {c.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
