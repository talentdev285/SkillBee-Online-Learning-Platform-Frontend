import {
  FaBriefcase,
  FaFileAlt,
  FaClock,
  FaUserTie,
  FaPenFancy,
  FaChalkboardTeacher,
} from "react-icons/fa";

const benefits = [
  {
    icon: FaBriefcase,
    text: "Dedicated job placement team for jobs",
  },
  {
    icon: FaFileAlt,
    text: "CV builder and expert CV review",
  },
  {
    icon: FaClock,
    text: "18 hours live support in specific courses",
  },
  {
    icon: FaUserTie,
    text: "Special CV and job support in pro batch",
  },
  {
    icon: FaPenFancy,
    text: "Opportunity to test yourself in live tests",
  },
  {
    icon: FaChalkboardTeacher,
    text: "Up to 3 support classes per day in specific courses",
  },
];

export default function LiveCourseBenefits() {
  return (
    // Section Wrapper: Padding is already responsive, which is great.
    <section className="bg-bg py-20 px-6 sm:py-24 lg:px-8 font-sans">
      <div className="mx-auto max-w-7xl">
        {/* Header Section: Typography is already responsive, great job. */}
        <div className="text-center">
          <h2 className="text-base font-semibold leading-7 text-accent">
            Our Commitment
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            What you get in the live course
          </p>
          <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-text-secondary">
            Everything you need to succeed, from expert-led classes to dedicated
            career support.
          </p>
        </div>

        {/* --- RESPONSIVE BENEFITS GRID --- */}
        <div
          className="
          mt-12 sm:mt-16
          grid 
          grid-cols-1        /* 1 column on mobile (default) */
          md:grid-cols-2      /* 2 columns on tablets (medium screens) */
          lg:grid-cols-3      /* 3 columns on desktops (large screens) */
          gap-6 lg:gap-8      /* Smaller gap on mobile, larger on desktop */
        "
        >
          {benefits.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="
                  w-full bg-bg-card p-8 text-center rounded-2xl shadow-md border border-transparent 
                  transition-all duration-300 ease-in-out 
                  hover:shadow-lg hover:border-border-color hover:-translate-y-1.5 /* Slightly increased lift on hover */
                "
              >
                {/* Icon Container: The size is static, which is fine, but you could make it responsive if desired */}
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-bg-interactive">
                  <IconComponent
                    className="h-8 w-8 text-accent"
                    aria-hidden="true"
                  />
                </div>

                {/* --- RESPONSIVE CARD TEXT --- */}
                <p
                  className="
                  mt-6 
                  text-sm      /* Smaller text on mobile for better fit */
                  sm:text-base   /* Standard text size on larger screens */
                  font-medium leading-7 text-text-secondary"
                >
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
