import { useState, type FC, type ChangeEvent, type FormEvent } from "react"; // 1. Import necessary types
import Seo from "../components/common/Seo";
// 2. Define an interface for the form's state shape
interface FormDataState {
  name: string;
  email: string;
  message: string;
}

const ContactSection: FC = () => {
  // 3. Type the useState hook with the interface
  const [formData, setFormData] = useState<FormDataState>({
    name: "",
    email: "",
    message: "",
  });

  // 4. Type the event handler for input/textarea changes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    // The logic is sound, now it's type-safe
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // 5. Type the event handler for form submission
  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    // Placeholder for actual submission logic (e.g., API call)
    console.log("Contact form submitted:", formData);
    alert("Thanks for contacting us! We'll get back to you shortly.");
    setFormData({ name: "", email: "", message: "" }); // Reset form
  };

  return (
    <section className="font-sans flex items-center justify-center min-h-[70vh] bg-gradient-to-br from-green-50 to-bg p-4 sm:p-8">
      <Seo title="Contact Us" description="Contact with us for any query." />
      <div
        className="w-full max-w-[820px] bg-bg-card rounded-2xl p-8 sm:p-12 md:p-16
                   shadow-[0_14px_40px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)]
                   transition-shadow duration-200 animate-fadeIn"
      >
        <h2 className="text-center text-primary font-extrabold text-3xl sm:text-4xl mb-2">
          Get in Touch
        </h2>
        <p className="text-center text-secondary text-base leading-relaxed mb-8">
          Have questions or feedback? We’re here to help. Fill out the form
          below and we’ll respond as soon as possible.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-6">
            <label
              htmlFor="name"
              className="block text-primary font-semibold mb-2"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Jane Doe"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 bg-bg-interactive border-[1.8px] border-border rounded-lg text-base 
                         placeholder:text-gray-400 placeholder:italic transition-all duration-200
                         focus:outline-none focus:bg-white focus:border-accent focus:ring-2 focus:ring-accent/50"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-primary font-semibold mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="jane@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 bg-bg-interactive border-[1.8px] border-border rounded-lg text-base 
                         placeholder:text-gray-400 placeholder:italic transition-all duration-200
                         focus:outline-none focus:bg-white focus:border-accent focus:ring-2 focus:ring-accent/50"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="message"
              className="block text-primary font-semibold mb-2"
            >
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              rows={6}
              required
              className="w-full p-3 bg-bg-interactive border-[1.8px] border-border rounded-lg text-base resize-y
                         placeholder:text-gray-400 placeholder:italic transition-all duration-200
                         focus:outline-none focus:bg-white focus:border-accent focus:ring-2 focus:ring-accent/50"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-6 bg-[var(--color-border)] text-white font-semibold rounded-lg shadow-md
                       hover:bg-[var(--color-accent)] transition-colors duration-200
                       focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent focus:ring-offset-bg-card"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
