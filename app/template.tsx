/** Subtle 200ms fade between pages (CSS only; disabled for reduced motion in globals.css). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
