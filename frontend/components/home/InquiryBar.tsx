"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ChevronDown,
  Landmark,
  Route,
  UsersRound,
} from "lucide-react";
import { preferences, type InquiryFields } from "@/lib/preferences";
import type { Content } from "@/lib/content";

const icons = { tour: UsersRound, method: Route, visit: Landmark };
type Choices = Partial<Record<(typeof preferences)[number], string>>;
const InquiryContext = createContext<{
  fields: InquiryFields;
  choices: Choices;
  choose: (key: keyof Choices, value: string) => void;
} | null>(null);

// Only option IDs live in this page's state. Nothing is booked, stored or sent.
export function InquiryProvider({
  children,
  fields,
}: {
  children: ReactNode;
  fields: InquiryFields;
}) {
  const [choices, setChoices] = useState<Choices>({});
  function choose(key: keyof Choices, value: string) {
    setChoices((current) => ({ ...current, [key]: value }));
  }
  return (
    <InquiryContext.Provider value={{ fields, choices, choose }}>
      {children}
    </InquiryContext.Provider>
  );
}

export function InquiryBar({ action }: { action: string }) {
  const context = useContext(InquiryContext);
  if (!context) return null;
  const { fields, choices, choose } = context;
  return (
    <div className="inquiryBar" id="preferences">
      <div className="button-grid">
        {preferences.map((key) => {
          const field = fields[key],
            Icon = icons[key];
          return (
            <label key={key}>
              <Icon aria-hidden size={23} strokeWidth={1.6} />
              <span>{field.label}</span>
              <span className="answer" aria-hidden="true">
                {field.options.find((option) => option.value === choices[key])
                  ?.title ?? field.placeholder}
              </span>
              <select
                aria-label={field.label}
                name={key}
                value={choices[key] ?? ""}
                onChange={(event) => choose(key, event.target.value)}
              >
                <option value="">{field.placeholder}</option>
                {field.options.map((item) => (
                  <option value={item.value} key={item.value}>
                    {item.title}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden size={16} />
            </label>
          );
        })}
        <a className="button gold" href="#contact">
          {action}
          <ArrowRight className="arrow" size={19} />
        </a>
      </div>
    </div>
  );
}

export function InquirySummary({ labels }: { labels: Content["inquiry"] }) {
  const context = useContext(InquiryContext);
  if (!context) return null;
  const { fields, choices } = context;
  const selected = preferences
    .map(
      (key) =>
        fields[key].options.find((option) => option.value === choices[key])
          ?.title,
    )
    .filter(Boolean);
  if (!selected.length) return null;
  return (
    <div className="selection">
      <strong>{labels.summary}</strong>
      <p>{selected.join(" · ")}</p>
      <a className="text-link" href="#preferences">
        {labels.edit}
      </a>
    </div>
  );
}

export function GroupInquiry({ children }: { children: ReactNode }) {
  const context = useContext(InquiryContext);
  return (
    <a
      className="text-link"
      href="#contact"
      onClick={() => context?.choose("tour", "group")}
    >
      {children}
    </a>
  );
}
