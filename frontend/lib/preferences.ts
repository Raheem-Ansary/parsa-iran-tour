import type { Content } from "./content";

export const preferences = ["tour", "method", "visit"] as const;

export function inquiryFields(t: Content) {
  function field(
    label: string,
    placeholder: string,
    options: Record<string, { title: string }>,
  ) {
    return {
      label,
      placeholder,
      options: Object.entries(options).map(([value, { title }]) => ({
        value,
        title,
      })),
    };
  }
  const p = t.inquiry;
  return {
    tour: field(p.tour, p.tourHint, t.types),
    method: field(p.method, p.methodHint, t.travel),
    visit: field(p.visit, p.visitHint, t.visits),
  };
}
export type InquiryFields = ReturnType<typeof inquiryFields>;
