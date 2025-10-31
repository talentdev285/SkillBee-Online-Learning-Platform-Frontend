import { type FC, type ReactElement } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

// --- 1. Import necessary types ---
import { type RootState } from "../../../redux_stores/store"; // Adjust path to your store
import { type Review } from "../../../api/courseDetailsData"; // Import the type for a single review
import { selectCourseBySlug } from "../../../features/courseDetail/courseDetailSlice";

import { CgProfile } from "react-icons/cg";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

// --- 2. Type the helper function's parameters and return value (No changes here) ---
const getStars = (rating: number): ReactElement[] => {
  const stars: ReactElement[] = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const totalStars = 5;

  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={`full-${i}`} color="#fbbf24" />);
  }

  if (hasHalfStar) {
    stars.push(<FaStarHalfAlt key="half" color="#fbbf24" />);
  }

  while (stars.length < totalStars) {
    stars.push(<FaRegStar key={`empty-${stars.length}`} color="#fbbf24" />);
  }

  return stars;
};

const Reviews: FC = () => {
  // --- 3. Type the hooks (No changes here) ---
  const { slug } = useParams<{ slug: string }>();
  const course = useSelector((state: RootState) =>
    selectCourseBySlug(slug)(state)
  );

  if (!course) {
    return <p>Course not found.</p>;
  }

  const { reviews } = course;

  return (
    // Section with background color (--color-bg)
    <section className=" max-w-7xl mx-auto my-10 px-5 font-[--font-family]">
      <div className="text-center mb-10">
        {/* Subtitle with secondary text color (--color-text-secondary) */}
        <p className="text-sm font-semibold text-[#2e3a25] tracking-widest mb-2">
          FEEDBACK
        </p>
        {/* Heading with primary text color (--color-text-primary) */}
        <h4 className="mb-12 text-3xl font-bold text-gray-900 md:text-4xl">
          Listen to our learners
        </h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* --- 4. Use a unique ID for the key (No changes here) --- */}
        {reviews.map((item: Review) => (
          // Card with specified background, border, shadow, and transition properties
          <div
            key={item._id}
            className="bg-white border-2 border-[#6cd96c] rounded-2xl shadow-lg p-7 transition-all duration-200 ease-in-out hover:-translate-y-1.5 hover:shadow-xl hover:border-[#4db44d]"
          >
            <div className="text-center">
              {/* Icon with accent color (--color-accent) */}
              <div className="mb-4 text-[#33a833] flex justify-center">
                <CgProfile size={40} />
              </div>
              {/* Student name with primary text color (--color-text-primary) */}
              <h6 className="text-base font-semibold text-[#084d23] mb-2">
                {item.student}
              </h6>

              {/* Feedback text with secondary text color (--color-text-secondary) */}
              <p className="text-sm text-[#2e3a25] leading-relaxed">
                {item.feedback}
              </p>
              <div className="mt-4 flex justify-center items-center gap-1">
                {getStars(item.rating)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
