import type { ReactNode } from "react";

type ChatDraftProps = {
  title: string;
  /** What the person types. */
  ask: string;
  reply: string;
  item: string;
  detail: string;
  amount: string;
  unit?: string;
  action: string;
  caption?: string;
  children: ReactNode;
};

/** A tinted, full-bleed band: the reasoning beside a sketch of the chat. */
const ChatDraft = ({ title, ask, reply, item, detail, amount, unit, action, caption, children }: ChatDraftProps) => (
  <section className="col-span-full my-10 grid items-center gap-10 bg-metal-50 py-14 shadow-[0_0_0_100vmax_var(--color-metal-50)] [clip-path:inset(0_-100vmax)] md:my-14 md:grid-cols-2 md:gap-16 md:py-20 dark:bg-[#1d1a1e] dark:shadow-[0_0_0_100vmax_#1d1a1e]">
    <div className="[&>p:last-child]:mb-0">
      <h2 className="mb-3.5 text-[28px] font-black leading-[1.2] text-myblack md:text-[32px] dark:text-white">{title}</h2>
      {children}
    </div>
    <figure className="flex flex-col gap-3.5 text-[17px]">
      <p className="max-w-[90%] self-end rounded-[18px] rounded-br-sm bg-mygreen-ink px-4.5 py-3 text-white dark:bg-myred">{ask}</p>
      <div className="w-full max-w-[400px] rounded-[18px] rounded-bl-sm bg-white p-5 text-myblack ring-1 ring-black/5">
        <p className="text-[15px] text-metal-600">{reply}</p>
        <div className="my-3.5 flex justify-between gap-4">
          <div>
            <p className="font-bold">{item}</p>
            <p className="text-[15px] text-metal-600">{detail}</p>
          </div>
          <p className="whitespace-nowrap font-bold">
            {amount} {unit && <span className="text-sm uppercase">{unit}</span>}
          </p>
        </div>
        <div aria-hidden className="rounded-[10px] bg-mygreen-ink py-2 text-center font-bold text-white">{action}</div>
      </div>
      {caption && <figcaption className="text-[15px] text-metal-500 dark:text-metal-300">{caption}</figcaption>}
    </figure>
  </section>
);

export default ChatDraft;
