import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

// Slice imported here
import { selectCourseBySlug } from "../../../features/courseDetail/courseDetailSlice";

// Icons
import { FaRegCheckCircle } from "react-icons/fa";

const Outcomes = () => {
  const { slug } = useParams();
  const course = useSelector(selectCourseBySlug(slug));

  if (!course) return <p>Course not found.</p>;

  const { outcomes } = course;

  return (
    // Equivalent to .course-benefits
    // NOTE: Assumes font-family is set globally, e.g., in tailwind.config.js
    <div className="bg-white py-[60px] px-6 text-gray-800 max-w-[1200px] mx-auto text-center">
      {/* Equivalent to .benefits-heading */}
      {/* NOTE: var(--color-primary) is mapped to text-gray-800 */}
      {/* NOTE: var(--color-accent) is mapped to bg-green-500 */}
      <h4
        className="
        text-center text-4xl font-bold text-gray-800 mb-11 relative inline-block
        after:content-[''] after:block after:w-[60px] after:h-[3px] after:bg-green-500 after:mt-3 after:mx-auto after:rounded-sm
        "
      >
        What will be taught in the course?
      </h4>

      {/* Equivalent to .benefit-list (responsive grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {outcomes.map((item, index) => {
          return (
            // Equivalent to .benefit-item & .benefit-item:hover
            // NOTE: var(--color-accent) is mapped to green-500
            <div
              key={index}
              className="
              flex items-start text-left bg-green-50 rounded-xl p-6 px-5 shadow-md border border-transparent
              transition-all duration-300 ease-in-out
              hover:-translate-y-1.5 hover:shadow-xl hover:border-green-500
              "
            >
              {/* Equivalent to .benefit-icon */}
              {/* NOTE: var(--color-accent) is mapped to text-green-500 */}
              <div className="text-3xl text-green-500 mr-3 flex-shrink-0 mt-1">
                <FaRegCheckCircle />
              </div>

              {/* Equivalent to .benefit-content */}
              <div className="flex-1">
                {/* Equivalent to .benefit-title */}
                {/* NOTE: var(--color-primary) is mapped to text-gray-800 */}
                <h4 className="text-lg font-semibold mb-2 text-gray-800">
                  {item.title}
                </h4>

                {/* Equivalent to .benefit-description */}
                {/* NOTE: var(--color-muted) is mapped to text-gray-600 */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description2}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Outcomes;
