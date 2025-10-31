import { Link } from "react-router-dom";
import {
  FaFacebookSquare,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";
import { AiFillGithub } from "react-icons/ai";
import { type FC, type ReactNode } from "react"; // FC for Functional Component, ReactNode for the icon type

// --- TypeScript Type Definitions ---

// Type for a single social media link object
interface SocialLink {
  icon: ReactNode; // A React icon is a valid ReactNode
  href: string;
}

// Type for the contact information object
interface ContactInfo {
  email: string;
  address: string;
}

// --- Data object for footer content (now strongly typed) ---
const t: {
  logoText: string;
  description: string;
  community: string;
  social: SocialLink[];
  quickLinksTitle: string;
  quickLinks: string[];
  contactTitle: string;
  contact: ContactInfo;
  companyTitle: string;
  companyLinks: string[];
} = {
  logoText: "SkillBee",
  description: "Online live skill development platform.",
  community: "Connect with the community",
  social: [
    { icon: <FaFacebookSquare size={28} />, href: "https://facebook.com" },
    { icon: <FaInstagram size={28} />, href: "https://instagram.com" },
    { icon: <FaYoutube size={28} />, href: "https://youtube.com" },
    {
      icon: <AiFillGithub size={28} />,
      href: "https://github.com/talentdev285",
    },
    {
      icon: <FaLinkedin size={28} />,
      href: "https://www.linkedin.com/in/murshida2023/",
    },
  ],
  quickLinksTitle: "Quick Links",
  quickLinks: [
    "Upcoming Live Batches",
    "Free Courses",
    "Live Workshops",
    "Blog",
  ],
  contactTitle: "Contact",
  contact: {
    email: "talentdev285@gmail.com",
    address: "Sirajganj, Bangladesh",
  },
  companyTitle: "Company",
  companyLinks: [
    "About Us",
    "Refund Policy",
    "Privacy Policy",
    "Terms & Conditions",
  ],
};

// --- Reusable LinkColumn Component (DRY principle) ---
interface LinkColumnProps {
  title: string;
  links: string[];
}

const LinkColumn: FC<LinkColumnProps> = ({ title, links }) => (
  <div>
    <h4 className="text-base font-bold text-[#084d23] mb-6 relative pb-2">
      {title}
      <span className="absolute bottom-0 left-0 h-[3px] w-10 bg-[#33a833] rounded"></span>
    </h4>
    <ul className="space-y-3">
      {links.map((link, i) => (
        <li key={i}>
          <Link
            to="#" // Assuming these are internal links
            className="text-[#2e3a25] transition-all duration-200 ease-in-out flex items-center gap-2 hover:text-[#33a833] hover:translate-x-1"
          >
            {link}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

// --- Main Footer Component ---
const Footer: FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#f7fff7] font-['Helvetica_Neue',_sans-serif] border-t border-[#6cd96c]">
      <div className="container mx-auto px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left">
          {/* Column 1: Brand and Social */}
          <div className="md:col-span-2 lg:col-span-1">
            <Link
              to="/"
              className="text-4xl font-bold text-[#084d23] transition-opacity duration-200 hover:opacity-80"
            >
              {t.logoText.slice(0, 5)}
              <span className="text-[#33a833]">{t.logoText.slice(5)}</span>
            </Link>
            <p className="mt-4 text-base text-[#2e3a25]">{t.description}</p>

            <p className="mt-8 text-lg text-[#084d23] font-semibold">
              {t.community}
            </p>
            <div className="mt-4 flex items-center gap-4">
              {t.social.map((s, i) => (
                <Link
                  key={i}
                  to={s.href}
                  target="_blank" // react-router-dom's <Link> will pass this to the underlying <a> tag
                  rel="noopener noreferrer"
                  className="text-[#2e3a25] transition-all duration-200 ease-in-out hover:text-[#33a833] hover:scale-110"
                >
                  {s.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <LinkColumn title={t.quickLinksTitle} links={t.quickLinks} />

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-base font-bold text-[#084d23] mb-6 relative pb-2">
              {t.contactTitle}
              <span className="absolute bottom-0 left-0 h-[3px] w-10 bg-[#33a833] rounded"></span>
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to={`mailto:${t.contact.email}`}
                  className="text-[#2e3a25] transition-colors duration-200 ease-in-out hover:text-[#33a833]"
                >
                  {t.contact.email}
                </Link>
              </li>
              <li className="text-[#2e3a25]">{t.contact.address}</li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <LinkColumn title={t.companyTitle} links={t.companyLinks} />
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="mt-16 pt-8 border-t border-[#6cd96c]/30 text-center">
          <p className="text-sm text-[#2e3a25]">
            © {currentYear} {t.logoText}. All Rights Reserved by Murshida K.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
