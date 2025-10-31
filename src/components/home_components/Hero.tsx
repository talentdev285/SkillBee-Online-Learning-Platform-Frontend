import { FaArrowRightLong } from "react-icons/fa6";
import heroImage from "../../assets/images/hero.png";

export default function Hero() {
  return (
    <section
      className="
      relative z-10 flex flex-wrap items-center overflow-hidden rounded-3xl
      bg-gradient-to-br from-[var(--color-bg-sidebar)] to-[#e0f5e0]
      shadow-lg shadow-[var(--color-accent)]/20

      /* --- RESPONSIVE CHANGES --- */
      /* From two-column to single-column layout on smaller screens */
      justify-center lg:justify-between 
      
      /* Reduced padding on mobile, larger on desktop */
      gap-8 p-6 md:p-8 lg:gap-12 lg:p-12 lg:px-[60px]
    "
    >
      {/* Glow effect: Hidden on mobile for simplicity, visible on desktop */}
      <div
        className="
        pointer-events-none absolute top-[-50px] right-[-100px] z-0 h-[300px] w-[300px] 
        rounded-full bg-[radial-gradient(circle,var(--color-border)_30%,transparent_70%)] 
        opacity-50 blur-[100px]

        /* --- RESPONSIVE CHANGE --- */
        /* Hidden on small screens, shown on large screens */
        hidden lg:block
      "
      ></div>

      {/* Left Content */}
      <div
        className="
        z-10 animate-fade-right duration-1000 ease-out 
        text-center lg:text-left

        /* --- RESPONSIVE CHANGES --- */
        /* Takes full width on mobile, half-width on desktop */
        w-full lg:basis-1/2 lg:min-w-[320px]
      "
      >
        <h1
          className="
          mb-5 font-extrabold leading-[1.15] tracking-tight text-[var(--color-text-primary)] 
          [text-shadow:0_1px_2px_rgba(0,0,0,0.05)]

          /* --- RESPONSIVE CHANGE --- */
          /* Scaled font size for different breakpoints */
          text-4xl sm:text-5xl lg:text-[52px]
        "
        >
          Unlock Your Potential with{" "}
          <span
            className="
            bg-gradient-to-r from-[var(--color-border)] to-[var(--color-accent)] bg-clip-text
            font-style: italic text-transparent
          "
          >
            SkillBee
          </span>
        </h1>
        <p
          className="
          mb-8 max-w-[520px] leading-relaxed text-[var(--color-text-secondary)]
          mx-auto lg:mx-0 /* Center text on mobile */

          /* --- RESPONSIVE CHANGE --- */
          /* Smaller text on mobile, larger on desktop */
          text-base lg:text-[19px] 
        "
        >
          Master in-demand skills with expert-led courses. Whether you're
          starting fresh or upskilling, SkillBee helps you grow, learn, and
          thrive in today’s digital world.
        </p>
        <button
          className="
          inline-flex items-center rounded-full bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-border)]
          font-bold text-[var(--color-bg)] shadow-md shadow-[var(--color-accent)]/40
          transition-all duration-200 ease-in-out
          opacity-0 animate-fade animate-delay-500
          hover:scale-105 hover:shadow-lg hover:shadow-[var(--color-accent)]/40
          focus:outline-none focus:ring-4 focus:ring-[var(--color-border)]/50

          /* --- RESPONSIVE CHANGES --- */
          /* Adjusted padding and font size for touch targets vs. mouse */
          py-3 px-8 text-base
          md:py-[14px] md:px-[36px] md:text-[17px]
        "
        >
          Get Started <FaArrowRightLong className="ml-2" />
        </button>
      </div>

      {/* Right Content - Image */}
      <div
        className="
        group z-10 flex w-full items-center justify-center

        /* --- RESPONSIVE CHANGES --- */
        /* Takes full width on mobile, ~45% width on desktop */
        lg:w-auto lg:basis-[45%] lg:min-w-[320px]
      "
      >
        <img
          width={460}
          height={460}
          src={heroImage}
          alt="Learning and growth illustration"
          className="
            h-auto w-full max-w-[340px] rounded-[28px] /* Smaller max-width on mobile */
            shadow-lg drop-shadow-[0_5px_15px_rgba(51,168,51,0.2)] will-change-transform
            transition-all duration-300 ease-in-out
            group-hover:scale-105 group-hover:-rotate-2 
            group-hover:shadow-xl group-hover:shadow-[var(--color-accent)]/30
            group-hover:drop-shadow-[0_8px_20px_rgba(51,168,51,0.3)]
            
            /* --- RESPONSIVE CHANGE --- */
            /* Larger max-width on desktop */
            md:max-w-[460px] 
          "
        />
      </div>
    </section>
  );
}
