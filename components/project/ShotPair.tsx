import type { ReactNode } from "react";

/** Two Shots side by side on larger screens, stacked on phones. */
const ShotPair = ({ children }: { children: ReactNode }) => (
  <div className="col-span-full my-8 grid gap-8 md:my-12 md:grid-cols-2 md:gap-6 [&>figure]:col-span-1 [&>figure]:my-0">
    {children}
  </div>
);

export default ShotPair;
