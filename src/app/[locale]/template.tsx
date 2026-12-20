/**
 * ENTER-only route transition (150ms opacity-only fade, no DOM remounting so LCP is never delayed).
 */
export default function LocaleTemplate({ children }: { children: React.ReactNode }) {
  return <div className="route-enter-fade">{children}</div>;
}
