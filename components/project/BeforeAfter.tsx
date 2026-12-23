import { cn } from "@/utils/cn";

type BeforeAfterProps = {
  before: string;
  /** The scattered things the project replaces. */
  scraps: string[];
  after: string;
  /** Large figure in the "after" card. */
  value?: string;
  unit?: string;
  note?: string;
};

const tilts = ["-rotate-3", "rotate-2", "-rotate-2", "rotate-3", "-rotate-1"];

const BeforeAfter = ({ before, scraps, after, value, unit, note }: BeforeAfterProps) => (
  <div className="col-span-full my-10 grid items-center gap-10 md:my-14 md:grid-cols-2 md:gap-16">
    <div>
      <h2 className="mb-3.5 text-[28px] font-black leading-[1.2] text-myblack md:text-[32px] dark:text-white">before</h2>
      <p className="mb-7 text-[17px] leading-[1.7] text-metal-700 dark:text-metal-200">{before}</p>
      <ul className="flex flex-wrap gap-4">
        {scraps.map((scrap, i) => (
          <li
            key={scrap}
            className={cn(
              "rounded-xl border border-dashed border-mygreen/60 bg-metal-50 px-5 py-3 text-2xl font-medium text-myblack dark:border-myred dark:bg-[#1d1a1e] dark:text-white",
              tilts[i % tilts.length]
            )}
          >
            {scrap}
          </li>
        ))}
      </ul>
    </div>
    <div className="rounded-[20px] bg-[#e6f4ee] p-7 text-myblack md:p-9">
      <h2 className="mb-3.5 text-[28px] font-black leading-[1.2] md:text-[32px]">{after}</h2>
      {value && (
        <p className="text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          {unit && <span className="mr-2 text-xl font-medium uppercase tracking-normal text-[#2f6b5b]">{unit}</span>}
          {value}
        </p>
      )}
      {note && <p className="mt-3 text-[17px] leading-[1.6] text-[#2f4a43]">{note}</p>}
    </div>
  </div>
);

export default BeforeAfter;
