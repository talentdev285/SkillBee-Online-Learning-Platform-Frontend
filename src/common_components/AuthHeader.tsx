// AuthHeader.tsx

import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";

// icons
import { CiSearch } from "react-icons/ci";
import { GiHamburgerMenu } from "react-icons/gi";
import { FiLogOut } from "react-icons/fi";
import { CgProfile } from "react-icons/cg";

// Logo
import Logo from "../assets/images/skillbee-logo.png";

function AuthHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const user = useSelector((state: any) => state.auth.user); // Added 'any' for state type, adjust as per your Redux setup

  // Close dropdown when clicking outside
  const profileMenuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileMenuRef]);

  const getInitials = (name: string) => {
    if (!name) return "MM";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const initials = getInitials(user?.fullName);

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

      {/* Right section: Desktop Navigation and Profile actions */}
      <div className="hidden lg:flex items-center gap-6">
        <nav className="flex items-center gap-4">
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

        <div className="flex items-center gap-4">
          <Link to="/dashboard">
            {/* Dashboard button with a secondary style */}
            <button className="cursor-pointer rounded-lg border-2 border-[var(--color-border-hover)] bg-transparent px-5 py-2 font-bold tracking-wider text-[var(--color-text-primary)] shadow-md transition-all duration-200 hover:bg-[var(--color-border-hover)] hover:text-white hover:shadow-lg">
              Dashboard
            </button>
          </Link>

          {/* Profile Menu Dropdown */}
          <div className="relative" ref={profileMenuRef}>
            <button
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent)] text-lg font-bold text-white transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-[var(--color-accent)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--color-border-hover)] focus:ring-offset-2 focus:ring-offset-[var(--color-bg)]"
              aria-label="Toggle Profile Menu"
            >
              {initials}
            </button>

            {/* Dropdown Panel */}
            {showProfileDropdown && (
              <div className="absolute top-full right-0 mt-3 w-80 origin-top-right rounded-xl bg-[var(--color-bg-card)] shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none">
                <div className="p-4 border-b border-[var(--color-border)]">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-xl font-bold text-white">
                      {initials}
                    </div>
                    <div>
                      <strong className="block text-base font-semibold text-[var(--color-text-primary)]">
                        {user?.fullName || "Most Murshida Khatun"}
                      </strong>
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        {user?.phone || "+8801812719970"}
                      </p>
                      <span className="mt-1 inline-block rounded-full bg-teal-100 px-2 py-0.5 text-xs font-semibold text-teal-800">
                        Badge pan
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="py-2">
                  <li className="text-sm font-medium text-[var(--color-text-secondary)] px-4 py-1">
                    Quick Links
                  </li>
                  <li>
                    <Link
                      to="/verify"
                      onClick={() => setShowProfileDropdown(false)}
                      className="block px-4 py-2 text-[var(--color-text-primary)] hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)]"
                    >
                      Get Verified
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/class-join"
                      onClick={() => setShowProfileDropdown(false)}
                      className="block px-4 py-2 text-[var(--color-text-primary)] hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)]"
                    >
                      Go to Class Joining
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/my-courses"
                      onClick={() => setShowProfileDropdown(false)}
                      className="block px-4 py-2 text-[var(--color-text-primary)] hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)]"
                    >
                      My Courses
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/design-management"
                      onClick={() => setShowProfileDropdown(false)}
                      className="block px-4 py-2 text-[var(--color-text-primary)] hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)]"
                    >
                      Design Management
                    </Link>
                  </li>
                </ul>

                <div className="border-t border-[var(--color-border)] py-2 flex items-center justify-around">
                  <Link
                    to="/profile"
                    onClick={() => setShowProfileDropdown(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)]"
                  >
                    <CgProfile /> Profile
                  </Link>
                  <Link
                    to="/logout"
                    onClick={() => setShowProfileDropdown(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-red-500 transition-colors hover:bg-red-50 hover:text-red-600"
                  >
                    <FiLogOut /> Logout
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Hamburger Icon */}
      <button
        className="block lg:hidden text-3xl text-[var(--color-text-primary)]"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Open menu"
      >
        <GiHamburgerMenu />
      </button>

      {/* Mobile Menu */}
      <div
        className={`absolute top-[100px] left-0 w-full bg-[var(--color-bg-sidebar)] p-6 shadow-lg lg:hidden transition-transform duration-300 ease-in-out ${
          menuOpen ? "block" : "hidden"
        }`}
      >
        {/* Mobile Profile Info */}
        <div className="flex items-center gap-4 border-b border-[var(--color-border)] pb-6 mb-6">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-lg font-bold text-white">
            {initials}
          </div>
          <div>
            <strong className="block text-base font-semibold text-[var(--color-text-primary)]">
              {user?.fullName || "Most Murshida Khatun"}
            </strong>
            <p className="text-sm text-[var(--color-text-secondary)]">
              {user?.phone || "+8801812719970"}
            </p>
          </div>
        </div>

        <nav className="flex flex-col items-start gap-2">
          <Link
            to="/dashboard"
            onClick={handleLinkClick}
            className="w-full rounded-md px-3 py-3 font-semibold text-[var(--color-text-primary)] no-underline transition-colors duration-200 hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)]"
          >
            Dashboard
          </Link>
          <Link
            to="/about"
            onClick={handleLinkClick}
            className="w-full rounded-md px-3 py-3 font-semibold text-[var(--color-text-primary)] no-underline transition-colors duration-200 hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)]"
          >
            About
          </Link>
          <Link
            to="/contact"
            onClick={handleLinkClick}
            className="w-full rounded-md px-3 py-3 font-semibold text-[var(--color-text-primary)] no-underline transition-colors duration-200 hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)]"
          >
            Contact
          </Link>
          <Link
            to="/my-courses"
            onClick={handleLinkClick}
            className="w-full rounded-md px-3 py-3 font-semibold text-[var(--color-text-primary)] no-underline transition-colors duration-200 hover:bg-[var(--color-bg-interactive)] hover:text-[var(--color-accent)]"
          >
            My Courses
          </Link>
        </nav>

        <div className="mt-6 border-t border-[var(--color-border)]/50 pt-6 flex flex-col gap-4">
          <Link to="/profile" onClick={handleLinkClick}>
            <button className="flex w-full items-center justify-center gap-2 cursor-pointer rounded-lg border-2 border-[var(--color-border-hover)] bg-transparent px-5 py-2.5 font-bold tracking-wider text-[var(--color-text-primary)] shadow-md transition-all duration-200 hover:bg-[var(--color-border-hover)] hover:text-white hover:shadow-lg">
              Profile
            </button>
          </Link>
          <Link to="/logout" onClick={handleLinkClick}>
            <button className="flex w-full items-center justify-center gap-2 cursor-pointer rounded-lg border-none bg-red-500/90 px-5 py-2.5 font-bold tracking-wider text-white shadow-lg shadow-red-500/40 transition-all duration-200 hover:bg-red-500 hover:shadow-xl hover:shadow-red-500/60">
              Logout <FiLogOut />
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default AuthHeader;
