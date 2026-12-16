import type { ReactNode } from "react";

export default function HeroSection({
  labelledBy,
  className,
  children,
}: {
  labelledBy?: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={`relative isolate flex min-h-[max(100svh,600px)] w-full overflow-hidden ${className}`}
    >
      {children}
    </section>
  );
}
