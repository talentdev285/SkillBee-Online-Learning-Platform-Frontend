import Seo from "../components/common/Seo";

function AboutSection() {
  return (
    <section className="bg-[var(--color-bg)] px-4 py-16 font-[var(--font-family)] sm:px-6 lg:px-8 lg:py-24 overflow-hidden">
      <Seo title="About us" description="you will find details about us." />
      <div className="mx-auto max-w-7xl relative">
        {/* Background Gradients/Shapes - for visual interest */}
        <div className="absolute -top-16 -left-16 w-48 h-48 bg-[--color-border] opacity-10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000 hidden lg:block"></div>
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[--color-accent] opacity-10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000 hidden lg:block"></div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 gap-x-16 gap-y-20 lg:grid-cols-2 relative z-10">
          {/* Left Column: Text Content with Modern Typography */}
          <div className="flex flex-col justify-center text-center lg:text-left">
            <h1 className="text-5xl font-extrabold text-[--color-text-primary] sm:text-6xl leading-tight mb-6 animate-fade-in-up">
              Discover the{" "}
              <span className="text-[var(--color-accent)]">SkillBee</span>
              Difference
            </h1>
            <p className="mt-4 text-xl leading-relaxed text-[var(--color-text-secondary)] animate-fade-in-up animation-delay-200">
              Your gateway to practical, industry-ready skills. We empower
              learners and professionals with hands-on expertise to excel in
              today's dynamic world.
            </p>

            <div className="mt-12 animate-fade-in-up animation-delay-400">
              <h2 className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">
                Our Vision for Tomorrow
              </h2>
              <p className="text-lg leading-relaxed text-[var(--color-text-secondary)]">
                We envision a world where continuous learning is seamlessly
                integrated, accessible, and profoundly impactful. Bridging the
                divide between academic theory and the crucial practical skills
                demanded by modern industries.
              </p>
            </div>
          </div>

          {/* Right Column: "What We Offer" Feature Cards with Enhanced Styling */}
          <div className="space-y-6 flex flex-col justify-center">
            {/* Feature Card 1 */}
            <div className="flex items-center rounded-2xl bg-[--color-bg-card] p-6 shadow-[--shadow-lg] transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_15px_30px_-5px_rgb(0_0_0_/_0.15)] group animate-fade-in-right animation-delay-600">
              <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-[--color-accent] bg-opacity-15 text-3xl transition-all duration-300 group-hover:bg-opacity-100 group-hover:text-white">
                📚
              </span>
              <div className="ml-5">
                <h3 className="text-xl font-semibold text-[--color-text-primary] mb-1">
                  Live Instructor-Led Sessions
                </h3>
                <p className="text-base text-[--color-text-secondary]">
                  Immerse yourself in real-time learning with leading industry
                  experts.
                </p>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="flex items-center rounded-2xl bg-[--color-bg-card] p-6 shadow-[--shadow-lg] transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_15px_30px_-5px_rgb(0_0_0_/_0.15)] group animate-fade-in-right animation-delay-800">
              <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-[--color-accent] bg-opacity-15 text-3xl transition-all duration-300 group-hover:bg-opacity-100 group-hover:text-white">
                🛠️
              </span>
              <div className="ml-5">
                <h3 className="text-xl font-semibold text-[--color-text-primary] mb-1">
                  Project-Based Learning
                </h3>
                <p className="text-base text-[--color-text-secondary]">
                  Develop a robust portfolio by tackling meaningful, real-world
                  projects.
                </p>
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="flex items-center rounded-2xl bg-[--color-bg-card] p-6 shadow-[--shadow-lg] transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_15px_30px_-5px_rgb(0_0_0_/_0.15)] group animate-fade-in-right animation-delay-1000">
              <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-[--color-accent] bg-opacity-15 text-3xl transition-all duration-300 group-hover:bg-opacity-100 group-hover:text-white">
                🤝
              </span>
              <div className="ml-5">
                <h3 className="text-xl font-semibold text-[--color-text-primary] mb-1">
                  Vibrant Community & Mentorship
                </h3>
                <p className="text-base text-[--color-text-secondary]">
                  Connect, collaborate, and receive personalized career guidance
                  from peers and mentors.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action Section with a modern, engaging design */}
        <div className="mt-24 relative rounded-3xl bg-gradient-to-br from-[--color-accent] to-[--color-border] p-12 text-center shadow-[--shadow-lg] animate-fade-in-up animation-delay-1200">
          <h2 className="text-4xl font-extrabold text-black mb-5">
            Ready to <span className="italic">Elevate</span> Your Career?
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-black text-opacity-90 leading-relaxed">
            Join a thriving community dedicated to innovation, continuous
            growth, and lifelong learning. With SkillBee, you're not just
            acquiring skills; you're actively building a brighter future.
          </p>
          <a
            href="/"
            className="mt-10 inline-block rounded-full bg-black px-10 py-4 text-xl font-bold text-white hover:text-[var(--color-accent)] shadow-[--shadow-md] transition-all duration-300 hover:scale-105 hover:bg-gray-100 hover:shadow-[--shadow-lg] transform active:scale-95"
          >
            Explore Courses
          </a>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
