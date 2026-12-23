import Image from "next/image";

type Note = {
  /** Marker position on the image, in percent from the left and top. */
  x: number;
  y: number;
  text: string;
};

type ShotProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  notes?: Note[];
  caption?: string;
  priority?: boolean;
};

/** A full-width screenshot with optional numbered, handwritten notes. */
const Shot = ({ src, alt, width, height, notes = [], caption, priority }: ShotProps) => (
  <figure className="col-span-full my-8 md:my-12">
    <div className="relative">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes="(max-width: 1168px) 100vw, 1120px"
        className="h-auto w-full rounded-lg md:rounded-[20px] ring-1 ring-black/10 dark:ring-0"
      />
      {notes.map((note, i) => (
        <span
          key={note.text}
          aria-hidden
          style={{ left: `${note.x}%`, top: `${note.y}%` }}
          className="absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-mygreen-ink font-medownhere text-xl leading-none text-white md:size-12 md:border-[3px] md:text-4xl dark:bg-myred"
        >
          {i + 1}
        </span>
      ))}
    </div>
    {notes.length > 0 && (
      <ol className="mt-6 grid gap-x-11 gap-y-5 md:mt-8 md:grid-cols-3">
        {notes.map((note, i) => (
          <li key={note.text} className="flex items-start gap-3.5 font-medownhere text-myblack dark:text-white">
            <span aria-hidden className="shrink-0 text-5xl leading-[0.9] text-mygreen-ink dark:text-myred-ink">
              {i + 1}
            </span>
            <span className="text-[30px] leading-[1.15] md:text-[34px]">{note.text}</span>
          </li>
        ))}
      </ol>
    )}
    {caption && (
      <figcaption className="mt-3 text-[15px] text-metal-500 dark:text-metal-300">{caption}</figcaption>
    )}
  </figure>
);

export default Shot;
