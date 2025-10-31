export default function PromoBanners() {
  return (
    // The main container, using the new background color.
    // It's responsive, wrapping items and centering them.
    <div className="flex flex-wrap justify-center gap-8 bg-[var(--color-bg)] p-8 md:p-12">
      {/* --- Promo Banner 1: Live Sessions --- */}
      <div
        // The card uses the new card background and primary text color.
        // It features a subtle shadow that grows on hover, along with an accent border.
        // The layout is responsive, stacking on mobile (flex-col) and side-by-side on larger screens (sm:flex-row).
        className="group flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-transparent bg-[var(--color-bg-card)] text-[var(--color-text-primary)] shadow-md transition-all duration-200 ease-in-out hover:-translate-y-1 hover:border-[var(--color-border-hover)] hover:shadow-lg sm:flex-row"
      >
        {/* Image Container */}
        <div className="sm:w-5/12">
          <img
            // The image is responsive and scales gently on hover.
            className="h-56 w-full object-cover transition-transform duration-200 ease-in-out group-hover:scale-105 sm:h-full"
            src="https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            alt="Woman with headphones teaching a live session"
          />
        </div>

        {/* Content Container */}
        <div className="flex flex-col justify-center p-6 sm:w-7/12">
          <h2 className="mb-3 text-2xl font-bold">Join Our Live Sessions</h2>
          <p className="mb-5 text-[var(--color-text-secondary)]">
            Engage with experts in real-time and get your questions answered.
          </p>
          <button
            // The button uses the new accent color and has a subtle brightness change on hover.
            className="self-start rounded-full bg-[var(--color-accent)] py-2.5 px-6 font-semibold text-white transition-all duration-200 ease-in-out hover:scale-105 hover:brightness-95"
          >
            Explore Now
          </button>
        </div>
      </div>

      {/* --- Promo Banner 2: Career Boost --- */}
      <div className="group flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-transparent bg-[var(--color-bg-card)] text-[var(--color-text-primary)] shadow-md transition-all duration-200 ease-in-out hover:-translate-y-1 hover:border-[var(--color-border-hover)] hover:shadow-lg sm:flex-row">
        {/* Image Container */}
        <div className="sm:w-5/12">
          <img
            className="h-56 w-full object-cover transition-transform duration-200 ease-in-out group-hover:scale-105 sm:h-full"
            src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            alt="Team collaborating on a project to boost their careers"
          />
        </div>

        {/* Content Container */}
        <div className="flex flex-col justify-center p-6 sm:w-7/12">
          <h2 className="mb-3 text-2xl font-bold">Boost Your Career</h2>
          <p className="mb-5 text-[var(--color-text-secondary)]">
            Access curated courses and projects to level up your professional
            skills.
          </p>
          <button className="self-start rounded-full bg-[var(--color-accent)] py-2.5 px-6 font-semibold text-white transition-all duration-200 ease-in-out hover:scale-105 hover:brightness-95">
            Enroll Today
          </button>
        </div>
      </div>
    </div>
  );
}
