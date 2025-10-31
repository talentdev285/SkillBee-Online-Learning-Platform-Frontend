// CourseCard.tsx

import { type FC, type MouseEvent } from "react";
import { FaChair, FaCalendarDay } from "react-icons/fa";

interface CourseCardProps {
  imageSrc: string;
  onSeeDetails: (event: MouseEvent) => void;
  courseName?: string;
  batch?: string;
  seatsRemaining?: number;
  daysRemaining?: number;
}

const CourseCard: FC<CourseCardProps> = ({
  imageSrc,
  courseName = "Web Development",
  batch = "Batch 1",
  seatsRemaining = 20,
  daysRemaining = 30,
  onSeeDetails,
}) => {
  return (
    // 'group' is used to control child element visibility on hover (e.g., the button)
    <div
      className="group relative w-80 flex flex-col overflow-hidden rounded-2xl
             bg-[var(--color-bg-card)] shadow-[var(--shadow-md)]
             border border-transparent hover:border-[var(--color-border-hover)]
             transition-all duration-[var(--transition-speed)] ease-in-out
             hover:shadow-[var(--shadow-lg)] hover:-translate-y-1
             focus:outline-none 
             focus:border-2 focus:border-[var(--color-border)]
             active:bg-[var(--color-bg-interactive)] active:translate-y-0.5"
      tabIndex={0}
      style={{ fontFamily: "var(--font-family)" }}
    >
      {/* --- Image & Hover Overlay --- */}
      <div className="relative overflow-hidden">
        <img
          src={imageSrc}
          alt={`Promotional image for ${courseName} course`}
          // aspect-[16/10] creates a consistent image ratio
          className="aspect-[16/10] w-full object-cover 
                     transition-transform duration-300 group-hover:scale-105"
        />

        <button
          onClick={onSeeDetails}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 
                     translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100
                     flex items-center justify-center rounded-full px-5 py-2.5
                     bg-black/50 backdrop-blur-sm text-white text-sm font-semibold
                     transition-all duration-300 ease-in-out
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 
                     focus-visible:ring-offset-gray-800 focus-visible:ring-white"
        >
          See Details
        </button>
      </div>

      {/* --- Content Area --- */}
      {/* flex-grow allows this section to fill remaining space, pushing stats to the bottom */}
      <div className="flex flex-col flex-grow p-5">
        <div className="flex-grow">
          {/* Batch info styled as a modern tag */}
          <span
            className="mb-2 inline-block rounded-full bg-[var(--color-bg-interactive)] px-3 py-1 
                           text-xs font-medium text-[var(--color-text-primary)]"
          >
            {batch}
          </span>
          <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
            {courseName}
          </h2>
        </div>

        {/* --- Stats Section with Separator --- */}
        <div className="mt-4 pt-4 border-t border-dashed border-gray-200">
          <div className="flex justify-around">
            <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
              <FaChair className="text-base text-[var(--color-accent)]" />
              <span>{seatsRemaining} seats</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
              <FaCalendarDay className="text-base text-[var(--color-accent)]" />
              <span>{daysRemaining} days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
