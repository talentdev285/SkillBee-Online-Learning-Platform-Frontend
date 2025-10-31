import { type FC, useState } from "react"; // Import FC and useState
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

// --- 1. Import necessary types ---
import { type RootState } from "../../../redux_stores/store"; // Adjust path to your store
import { type Faq } from "../../../api/courseDetailsData"; // Import the type for a single FAQ item
import { selectCourseBySlug } from "../../../features/courseDetail/courseDetailSlice";

// icons
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const FrequentQ: FC = () => {
  // --- 2. Type the hooks ---
  const { slug } = useParams<{ slug: string }>();
  const course = useSelector((state: RootState) =>
    selectCourseBySlug(slug)(state)
  );

  // --- 3. Type the state variable ---
  // `openIndex` can be a number (the index of the open FAQ) or null (if all are closed).
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!course) {
    return <p>Course not found.</p>;
  }

  // TypeScript now knows `faqs` is of type `Faq[]`
  const { faqs } = course;

  // --- 4. Add a guard clause for when there are no FAQs ---
  if (!faqs || faqs.length === 0) {
    return (
      <div className="max-w-4xl mx-auto my-16 px-5 sm:px-6">
        <h4 className="text-2xl font-bold text-gray-900 mb-6">
          Frequently Asked Questions
        </h4>
        <p className="text-gray-600">No FAQs available for this course.</p>
      </div>
    );
  }

  // --- 5. Type the function parameter ---
  const toggleFAQ = (index: number): void => {
    // The logic here is already sound.
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto my-16 px-5 sm:px-6">
      <h4 className="text-center text-3xl font-bold text-gray-900 mb-8">
        Frequently Asked Questions
      </h4>
      {/* TypeScript knows `item` is of type `Faq` here */}
      {faqs.map((item: Faq, index: number) => (
        // --- 6. Improve the key for better rendering performance ---
        <div
          className="bg-white border border-gray-200 rounded-xl mb-4 shadow-sm overflow-hidden transition-all duration-300 ease-in-out"
          key={item._id || index}
        >
          <div
            className="flex justify-between items-center p-5 cursor-pointer"
            onClick={() => toggleFAQ(index)}
          >
            <div className="text-base font-semibold text-gray-800">
              {item.question}
            </div>
            <div className="text-lg text-green-600">
              {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
            </div>
          </div>
          {openIndex === index && (
            <div className="px-5 pb-5 bg-white">
              <div className="border-t border-gray-200 pt-4">
                <p className="text-sm leading-relaxed text-gray-600 m-0">
                  {item.answer}
                </p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FrequentQ;
