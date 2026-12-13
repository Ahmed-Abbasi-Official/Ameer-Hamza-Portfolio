import { Cog } from "lucide-react";

type Props = {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
};

export default function SectionHeading({ index, label, title, subtitle }: Props) {
  return (
    <>
      <p className="font-tech text-xs md:text-sm tracking-[0.3em] uppercase text-amber-600 dark:text-amber-400 mb-3">
        {index} / {label}
      </p>
      <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wide mb-4">{title}</h2>
      {/* dimension-line divider */}
      <div className="flex items-center justify-center gap-2 mb-5" aria-hidden="true">
        <span className="h-3 w-px bg-primary-500" />
        <span className="draw-line h-px w-16 md:w-28 bg-primary-500" />
        <Cog className="w-5 h-5 text-amber-500 animate-spin-slow" />
        <span className="draw-line h-px w-16 md:w-28 bg-primary-500" />
        <span className="h-3 w-px bg-primary-500" />
      </div>
      {subtitle && (
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">{subtitle}</p>
      )}
    </>
  );
}
