import { useState, useEffect } from "react"; // Import useEffect
import { useParams, useNavigate } from "react-router-dom"; // Import useParams
import { coursesRawData } from "../api/courseDetailsData";
import { PaymentOption } from "../components/payment_components/PaymentOption";

// ... (customStyles remain the same) ...

const PaymentPage: React.FC = () => {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>(); // Get the slug from the URL

  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null); // Initialize with null
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<string>("bKash");

  const handlePaymentRedirect = () => {
    if (!selectedCourse) return alert("No course selected!");

    // Pass course and payment method info via query params or state
    navigate(`/payment/${selectedPaymentMethod}`, {
      state: {
        courseId: selectedCourse.id,
        courseName: selectedCourse.courseName,
        amount: totalPayment,
      },
    });
  };

  // Use useEffect to find the course based on the slug when the component mounts or slug changes
  useEffect(() => {
    if (slug) {
      const courseBySlug = coursesRawData.find(
        (course) => course.slug === slug
      );
      if (courseBySlug && courseBySlug.id !== undefined) {
        setSelectedCourseId(courseBySlug.id);
      } else {
        // Handle case where slug doesn't match any course, e.g., redirect or show error
        console.warn(`Course with slug "${slug}" not found.`);
        // Optionally, default to the first course if not found
        setSelectedCourseId(coursesRawData[0]?.id || null);
      }
    } else {
      // If no slug is provided (e.g., direct navigation to /payment without a slug),
      // default to the first course or handle as appropriate.
      setSelectedCourseId(coursesRawData[0]?.id || null);
    }
  }, [slug]); // Re-run this effect if the slug changes

  const selectedCourse = coursesRawData.find(
    (course) => course.id === selectedCourseId
  );

  const paymentMethods = [
    {
      id: "bkash",
      name: "Bkash",
      imageSrc: "https://www.logo.wine/a/logo/BKash/BKash-bKash-Logo.wine.svg", // Replace with your actual path
    },
    {
      id: "nagad",
      name: "Nagad",
      imageSrc:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX0mp7VkpsXEQeSUy906yp7u6ZY7dAiNICvw&s", // Replace with your actual path
    },
  ];

  const subtotal = parseFloat(
    selectedCourse?.overview.action.price.replace("৳", "").replace(",", "") ||
      "0"
  );
  const discount = 200; // Example discount
  const totalPayment = subtotal - discount;

  return (
    <div
      className="min-h-screen bg-[var(--color-bg)] p-4 sm:p-6 lg:p-10 font-[var(--font-family)] text-[var(--color-text-secondary)]"
      // style={customStyles} // Ensure customStyles are either globally defined or passed here
    >
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text-primary)] mb-8 sm:mb-12 text-center tracking-tight">
        Complete Your Payment
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">
        {/* Left Side: Course Details & Payment Summary */}
        <div className="lg:col-span-2 bg-[var(--color-bg-card)] p-6 sm:p-8 rounded-2xl shadow-[var(--shadow-lg)] border border-gray-100 transform transition-all duration-[var(--transition-speed)] hover:shadow-[var(--shadow-lg)]">
          <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-gray-200">
            <div className="relative w-28 h-28 flex-shrink-0">
              <img
                src={selectedCourse?.imageSrc}
                alt={selectedCourse?.courseName}
                className="w-full h-full object-cover rounded-xl shadow-md transition-transform duration-[var(--transition-speed)] hover:scale-105"
              />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] text-center sm:text-left leading-tight">
              {selectedCourse?.courseName || "Loading Course..."}{" "}
              {/* Updated loading text */}
            </h2>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-5">
              Order Summary
            </h3>
            <div className="space-y-4 text-base sm:text-lg">
              <div className="flex justify-between items-center pb-2 border-b border-[var(--color-bg-interactive)]">
                <span>Course Price</span>
                <span className="font-semibold text-[var(--color-text-primary)]">
                  {selectedCourse?.overview.action.price || "৳0"}
                </span>
              </div>
              <div className="flex justify-between items-center text-[var(--color-accent)] bg-[var(--color-bg-interactive)] rounded-lg p-3">
                <div className="flex items-center">
                  <span className="bg-[var(--color-accent)]/10 text-[var(--color-accent)] px-3 py-1 rounded-full text-xs sm:text-sm font-medium mr-3">
                    DISCOUNT
                  </span>{" "}
                  <span className="font-medium">Special Discount</span>
                </div>
                <span className="font-semibold">
                  - ৳ {discount.toLocaleString("bn-BD")}
                </span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-200 font-bold text-xl sm:text-2xl text-[var(--color-text-primary)]">
                <span>Total Payable:</span>
                <span>৳ {totalPayment.toLocaleString("bn-BD")}</span>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-7 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-center sm:justify-start bg-[var(--color-bg-interactive)] p-5 rounded-xl text-center sm:text-left">
            <img
              src="https://img.icons8.com/ios-filled/30/phone.png"
              alt="phone icon"
              className="w-6 h-6 mr-0 sm:mr-3 mb-3 sm:mb-0 opacity-80"
            />
            <p className="text-sm sm:text-base text-[var(--color-text-secondary)]">
              Need assistance? Call us at{" "}
              <a
                href="tel:+8801332102757"
                className="text-[var(--color-accent)] hover:underline font-semibold transition-colors duration-[var(--transition-speed)]"
              >
                +8801332102757
              </a>{" "}
              (10 AM to 10 PM daily)
            </p>
          </div>
        </div>

        {/* Right Side: Payment Options & Final Checkout */}
        <div className="lg:col-span-1 bg-[var(--color-bg-card)] p-6 sm:p-8 rounded-2xl shadow-[var(--shadow-lg)] border border-gray-100">
          <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-6">
            Choose Payment Method
          </h3>
          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <PaymentOption
                key={method.id}
                id={method.id}
                name={method.name}
                imageSrc={method.imageSrc}
                isSelected={selectedPaymentMethod === method.id}
                onSelect={setSelectedPaymentMethod}
              />
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-gray-200">
            <div className="flex justify-between items-center mb-6 font-bold text-xl sm:text-2xl text-[var(--color-text-primary)]">
              <span>Total:</span>
              <span>৳ {totalPayment.toLocaleString("bn-BD")}</span>
            </div>
            <button
              onClick={handlePaymentRedirect}
              className="w-full h-14 bg-[var(--color-accent)] hover:bg-[var(--color-border-hover)] text-white font-bold py-3 px-6 rounded-xl text-lg transition-all duration-[var(--transition-speed)] shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transform hover:scale-[1.01] flex items-center justify-center"
            >
              Complete Payment <span className="ml-3 text-xl">→</span>
            </button>

            <p className="flex items-center justify-center text-sm text-gray-500 mt-5 font-medium">
              <img
                src="https://img.icons8.com/ios-filled/28/lock--v1.png"
                alt="lock icon"
                className="w-5 h-5 mr-2 opacity-80"
              />
              Your payment is secure and encrypted.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PaymentPage;
