import { type FC } from "react";

// The interface remains the same
interface TestimonialCardProps {
  quote: string;
  name: string;
  batch: string;
  initials: string;
}

const TestimonialCard: FC<TestimonialCardProps> = ({
  quote,
  name,
  batch,
  initials,
}) => {
  return (
    <div
      className="
        group relative flex flex-col bg-white
        p-6 md:p-8 rounded-xl shadow-sm transition-all duration-300
        border border-transparent hover:border-accent hover:shadow-lg hover:-translate-y-1
      "
    >
      {/* 
        Giant Decorative Quote Mark in the background.
        It's a background element, so we make it non-selectable.
      */}
      <div
        aria-hidden="true"
        className="
          absolute top-0 right-6 font-serif text-[10rem] leading-none 
          text-slate-100 select-none transition-transform duration-500
          group-hover:rotate-3 group-hover:scale-105
        "
      >
        “
      </div>

      {/* Profile Section (Byline) - Now at the top */}
      <div className="relative z-10 flex items-center gap-4 mb-6">
        <div
          className="
            flex h-14 w-14 items-center justify-center rounded-full
            bg-accent font-bold text-xl text-[var(--color-border-hover)] shadow-sm
            ring-2 ring-accent/20
          "
        >
          {initials}
        </div>
        <div className="flex flex-col">
          <h4 className="text-lg font-bold text-text-primary">{name}</h4>
          <span className="text-sm text-text-secondary">{batch}</span>
        </div>
      </div>

      {/* Main Quote Content */}
      <div className="relative z-10 flex-grow">
        <p className="text-base md:text-lg leading-relaxed text-slate-700">
          {quote}
        </p>
      </div>
    </div>
  );
};

export default TestimonialCard;
