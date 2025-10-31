import { type FC } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

// --- 1. Import necessary types (Unchanged) ---
import { type RootState } from "../../../redux_stores/store"; // Adjust path to your store
import { selectCourseBySlug } from "../../../features/courseDetail/courseDetailSlice";

// You may need to export this from your data file if you haven't already
interface FeatureItem {
  icon: string;
  description: string;
}

const Features: FC = () => {
  // --- 2. Type the hooks (Unchanged) ---
  const { slug } = useParams<{ slug: string }>();
  const course = useSelector((state: RootState) =>
    selectCourseBySlug(slug)(state)
  );

  if (!course) {
    return <p className="text-center text-gray-600 py-10">Course not found.</p>;
  }

  const { features } = course;

  // --- 3. Handle the case where there are no features (Unchanged) ---
  if (!features || (Array.isArray(features) && features.length === 0)) {
    return null;
  }

  // --- 4. THE MAIN FIX: Handle the two possible types of `features` ---

  // Case 1: The features property is a complex object with a title and items
  if (
    typeof features === "object" &&
    !Array.isArray(features) &&
    features.items
  ) {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>{" "}
        {/* Subtle background pattern */}
        <div className="relative mx-auto max-w-7xl">
          <h4 className="mb-12 text-3xl font-bold text-gray-900 md:text-4xl text-center">
            {features.title}
            <span className="block h-1.5 w-24 bg-[var(--color-accent)] mx-auto mt-6 rounded-full opacity-90"></span>
          </h4>

          <div className="mx-auto grid max-w-fit grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {features.items.map((item: FeatureItem, index: number) => (
              <div
                key={index}
                className="relative group flex flex-col items-center p-8 bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 ease-in-out transform hover:-translate-y-3 hover:scale-105 border border-gray-100 overflow-hidden"
              >
                {/* Background blob/gradient effect on hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-50 to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 flex flex-col items-center">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 shadow-md">
                    {/* 5. Improved Accessibility for image icons */}
                    <img
                      src={item.icon}
                      alt={`Icon for ${item.description.substring(0, 20)}...`}
                      className="h-9 w-9 object-contain filter drop-shadow-sm"
                    />
                  </div>
                  <p className="text-lg font-semibold text-gray-800 leading-relaxed text-center group-hover:text-gray-900">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Case 2: The features property is a simple array of strings
  if (Array.isArray(features)) {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>{" "}
        {/* Subtle background pattern */}
        <div className="relative mx-auto max-w-6xl">
          <h2 className="mb-16 text-center text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            What You'll Learn
            <span className="block h-1.5 w-24 bg-blue-600 mx-auto mt-6 rounded-full opacity-90"></span>
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-6 sm:gap-x-12 sm:gap-y-8 max-w-4xl mx-auto">
            {features.map((feature: string, index: number) => (
              <li
                key={index}
                className="flex items-start bg-white p-5 rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:border-blue-200"
              >
                <div className="flex-shrink-0 mr-4 mt-0.5 text-blue-500">
                  <svg
                    className="h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="text-base text-gray-700 leading-relaxed font-medium">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  // Fallback case
  return null;
};

export default Features;
