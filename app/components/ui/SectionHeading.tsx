interface SectionHeadingProps {
  id: string;
  title: string;
  /** Japanese subtitle, decorative only */
  kana: string;
}

export function SectionHeading({ id, title, kana }: SectionHeadingProps) {
  return (
    <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-8 md:mb-10">
      <h2 id={id} className="sk-display text-[28px] md:text-[40px]">
        {title}
      </h2>
      <span className="sk-display text-pri text-xl md:text-2xl" aria-hidden="true" lang="ja">
        {kana}
      </span>
    </header>
  );
}
