import { type FC } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

// --- 1. Imports remain the same ---
import { type RootState } from "../../../redux_stores/store";
import { type Instructor as InstructorType } from "../../../api/courseDetailsData";
import { selectCourseBySlug } from "../../../features/courseDetail/courseDetailSlice";

const Instructor: FC = () => {
  // --- 2. Hooks remain the same ---
  const { slug } = useParams<{ slug: string }>();
  const course = useSelector((state: RootState) =>
    selectCourseBySlug(slug)(state)
  );

  if (!course) {
    return <p>Course not found.</p>;
  }

  // --- 3. Data normalization remains the same ---
  const instructorsArray: InstructorType[] = Array.isArray(course.instructor)
    ? course.instructor
    : [course.instructor];

  return (
    // --- Styles for .instructor-section ---
    <div className="max-w-6xl mx-auto my-16 px-8 text-center font-sans text-zinc-800 md:my-20">
      <h4 className="mb-12 text-3xl font-bold text-gray-900 md:text-4xl">
        {instructorsArray.length > 1 ? "Instructors" : "Instructor"}
      </h4>
      {/* --- Styles for .instructor-row --- */}
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3 items-center justify-center">
        {instructorsArray.map((item) => (
          // --- Styles for .instructor-card & group for hover effects ---
          <div
            key={item.name}
            className="group flex flex-col items-center rounded-2xl border border-transparent bg-gradient-to-br from-white to-gray-50 p-8 text-center shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-indigo-600 hover:bg-white hover:shadow-xl"
          >
            <img
              // --- Styles for .instructor-img & group-hover styles ---
              className="mb-6 h-[130px] w-[130px] rounded-full border-[4.5px] border-[var(--color-accent)] object-cover shadow-lg shadow-indigo-500/20 transition-shadow duration-300 ease-in-out group-hover:shadow-xl group-hover:shadow-indigo-500/40"
              src={
                item.profileImg ||
                item.image ||
                "https://www.svgrepo.com/show/373307/mongodb-opened.svg"
              }
              alt={item.name}
              width={150} // Width/height props are good for initial load & accessibility
              height={150}
            />
            {/* --- Styles for .instructor-name --- */}
            <h5 className="mb-2 mt-3 text-xl font-bold tracking-wide text-gray-800">
              {item.name}
            </h5>
            {/* --- Styles for .instructor-experience --- */}
            <p className="mb-3 text-base font-semibold tracking-wide text-gray-500">
              {item.experience}
            </p>
            {/* --- Styles for .instructor-bio --- */}
            <p className="max-w-[90%] select-text text-sm leading-relaxed text-gray-600">
              {item.bio}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Instructor;
