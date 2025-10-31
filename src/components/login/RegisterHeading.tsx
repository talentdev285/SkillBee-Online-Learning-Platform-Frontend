const RegisterHeading = () => {
  return (
    <div className="p-8 md:p-12 lg:p-16 text-gray-800 font-sans leading-relaxed">
      {/* Responsive font size and margin */}
      <h1 className="text-3xl md:text-4xl mb-4 font-semibold">
        Welcome to{" "}
        <span className="text-[var(--color-border-hover)]">SkillBee</span>
      </h1>
      {/* Responsive text size and width */}
      <p className="text-base md:text-lg mb-6 max-w-xl text-gray-600">
        Master new skills with ease. At SkillBee, we provide high-quality online
        courses designed to boost your career and personal growth.
      </p>

      <div className="cta mt-6">
        <h2 className="text-xl mb-3 font-medium">Why Join Us?</h2>
        {/* Using space-y utility for consistent spacing between list items */}
        <ul className="list-none p-0 space-y-2.5">
          <li className="text-base">🌟 500+ expertly crafted courses</li>
          <li className="text-base">📚 Learn at your own pace</li>
          <li className="text-base">🏆 Industry-recognized certifications</li>
          <li className="text-base">
            💼 Skill up for better job opportunities
          </li>
        </ul>
      </div>

      <div className="contact mt-8">
        <h3 className="text-lg mb-2 font-medium">Connect with Us</h3>
        <p>
          Email:{" "}
          <a
            href="mailto:talentdev285@gmail.com"
            className="text-[var(--color-border-hover)] hover:underline"
          >
            talentdev285@gmail.com
          </a>
        </p>
        <p>
          WhatsApp:{" "}
          <a
            href="mailto:+8801994015600"
            className="text-[var(--color-border-hover)] hover:underline"
          >
            +8801994015600
          </a>
        </p>
        <p>
          Follow us on:
          <a
            href="https://twitter.com/skillbee"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-border-hover)] hover:underline ml-1"
          >
            Twitter
          </a>
          ,
          <a
            href="https://facebook.com/skillbee"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-border-hover)] hover:underline ml-1"
          >
            Facebook
          </a>
          ,
          <a
            href="https://linkedin.com/company/skillbee"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-border-hover)] hover:underline ml-1"
          >
            LinkedIn
          </a>
        </p>
      </div>

      {/* Styled the quote with a left border for emphasis */}
      <p className="mt-10 text-base italic text-gray-500 border-l-4 border-blue-500 pl-4">
        “Join thousands of learners building their future with SkillBee.”
      </p>
    </div>
  );
};

export default RegisterHeading;
