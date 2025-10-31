import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div
      className="
    min-h-[80vh]
    flex
    flex-col
    justify-center
    items-center
    p-4
    sm:p-8
    font-sans
    bg-bg /* Mapped from --color-bg */
    animate-slide-in-left
  "
    >
      {/* Card container for better visual hierarchy and depth */}
      <div
        className="
      bg-bg-card /* Mapped from --color-bg-card */
      p-8
      sm:p-12
      rounded-2xl
      shadow-lg /* Mapped from --shadow-lg */
      border
      border-border/20 /* Using a semi-transparent version of --color-border */
      text-center
      max-w-md
      w-full
    "
      >
        <h1
          className="
        text-7xl /* Slightly adjusted size for better balance in the card */
        md:text-8xl
        font-extrabold
        text-accent /* Mapped from --color-accent */
        m-0
        leading-none /* Removes extra space */
      "
        >
          404
        </h1>
        <p
          className="
        text-xl
        sm:text-2xl
        font-bold
        mt-6
        mb-2
        text-text-primary /* Mapped from --color-text-primary */
      "
        >
          Page Not Found
        </p>
        <p
          className="
        text-base
        text-text-secondary /* Mapped from --color-text-secondary */
        mb-8
      "
        >
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="
        inline-block
        bg-accent /* Mapped from --color-accent */
        text-bg /* Using light background color for text for cohesion */
        font-semibold
        no-underline
        py-3
        px-8
        rounded-lg
        transition-all /* Animate all properties */
        duration-200 /* Mapped from --transition-speed */
        ease-in-out
        hover:bg-border-hover /* Mapped from --color-border-hover (darker green) */
        hover:shadow-md /* Mapped from --shadow-md */
        hover:-translate-y-1 /* Subtle lift effect on hover */
        focus:outline-none
        focus:ring-2
        focus:ring-offset-2
        focus:ring-accent
        focus:ring-offset-bg-card /* Ensure ring offset is on the card's background */
      "
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
