import { Link } from "react-router-dom";
import { useState } from "react";

// Icons
import { FaArrowRightLong } from "react-icons/fa6";
import { CiSearch } from "react-icons/ci";
import { GiHamburgerMenu } from "react-icons/gi";

// Imported logo here
import Logo from "../assets/images/skillbee-logo.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu when a link is clicked
  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    // The main header container with new theme colors
    <header className="sticky top-0 z-50 flex h-[100px] items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg)] px-6 shadow-md lg:px-10">
      {/* Left section: Logo and Desktop Search Bar */}
      <div className="flex items-center">
        <Link to="/" className="mr-6 flex-shrink-0" onClick={handleLinkClick}>
          <img
            src={Logo}
            alt="logo"
            className="h-[70px] w-auto object-contain"
          />
        </Link>

        {/* Desktop Search Bar: Styled with the new color palette */}
        <div className="hidden lg:flex h-12 items-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-[0.4rem_0.6rem] shadow-sm transition-all duration-200 ease-in-out hover:border-[var(--color-border-hover)] hover:shadow-lg hover:shadow-[var(--color-accent)]/20 focus-within:border-[var(--color-border-hover)] focus-within:shadow-lg focus-within:shadow-[var(--color-accent)]/20">
          <input
            type="text"
            placeholder="Search courses..."
            className="flex-1 border-none bg-transparent pr-2 text-base font-medium tracking-[0.02em] text-[var(--color-text-primary)] outline-none placeholder:italic placeholder:text-[var(--color-text-secondary)]/70 focus:placeholder:text-transparent"
          />
          <button className="flex h-9 cursor-pointer items-center justify-center rounded-lg border-none bg-[var(--color-accent)] px-3 font-semibold text-white shadow-md shadow-[var(--color-accent)]/40 transition-all duration-200 hover:scale-105 hover:bg-[var(--color-border-hover)] hover:shadow-lg hover:shadow-[var(--color-border-hover)]/60 focus:bg-[var(--color-border-hover)] focus:outline-none">
            <CiSearch size={20} />
          </button>
        </div>
      </div>

      {/* Right section: Desktop Navigation and Sign In button */}
      <div className="hidden lg:flex items-center gap-8">
        <nav className="flex items-center gap-5">
          <Link
            to="/about"
            className="rounded-md px-3 py-2 font-semibold tracking-[0.02em] text-[var(--color-text-primary)] no-underline transition-colors duration-200 hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)] focus:bg-[var(--color-bg-interactive)] focus:text-[var(--color-accent)] focus:outline-none"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="rounded-md px-3 py-2 font-semibold tracking-[0.02em] text-[var(--color-text-primary)] no-underline transition-colors duration-200 hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)] focus:bg-[var(--color-bg-interactive)] focus:text-[var(--color-accent)] focus:outline-none"
          >
            Contact
          </Link>
        </nav>
        <div className="flex items-center">
          <Link to="/login">
            <button className="flex items-center justify-center gap-2 cursor-pointer rounded-lg border-none bg-[var(--color-accent)] px-5 py-2.5 font-bold tracking-wider text-white shadow-lg shadow-[var(--color-accent)]/40 transition-all duration-200 hover:bg-[var(--color-border-hover)] hover:shadow-xl hover:shadow-[var(--color-border-hover)]/60 focus:bg-[var(--color-border-hover)] focus:outline-none">
              Sign In <FaArrowRightLong />
            </button>
          </Link>
        </div>
      </div>

      {/* Hamburger Icon: Styled with new primary text color */}
      <button
        className="block lg:hidden text-3xl text-[var(--color-text-primary)]"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Open menu"
      >
        <GiHamburgerMenu />
      </button>

      {/* Mobile Menu: Positioned absolutely, visibility toggled by state */}
      <div
        className={`absolute top-[100px] left-0 w-full bg-[var(--color-bg-sidebar)] p-6 shadow-lg lg:hidden transition-transform duration-300 ease-in-out ${
          menuOpen ? "block" : "hidden"
        }`}
      >
        <nav className="flex flex-col items-start gap-4">
          <Link
            to="/about"
            onClick={handleLinkClick}
            className="w-full rounded-md px-3 py-2 font-semibold text-[var(--color-text-primary)] no-underline transition-colors duration-200 hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)]"
          >
            About
          </Link>
          <Link
            to="/contact"
            onClick={handleLinkClick}
            className="w-full rounded-md px-3 py-2 font-semibold text-[var(--color-text-primary)] no-underline transition-colors duration-200 hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)]"
          >
            Contact
          </Link>
          <Link
            to="/openai"
            onClick={handleLinkClick}
            className="w-full rounded-md px-3 py-2 font-semibold text-[var(--color-text-primary)] no-underline transition-colors duration-200 hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)]"
          >
            OpenAI
          </Link>
        </nav>
        <div className="mt-6 border-t border-[var(--color-border)]/50 pt-6">
          <Link to="/login" onClick={handleLinkClick}>
            <button className="flex w-full items-center justify-center gap-2 cursor-pointer rounded-lg border-none bg-[var(--color-accent)] px-5 py-2.5 font-bold tracking-wider text-white shadow-lg shadow-[var(--color-accent)]/40 transition-all duration-200 hover:bg-[var(--color-border-hover)] hover:shadow-xl hover:shadow-[var(--color-border-hover)]/60">
              Sign In <FaArrowRightLong />
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
