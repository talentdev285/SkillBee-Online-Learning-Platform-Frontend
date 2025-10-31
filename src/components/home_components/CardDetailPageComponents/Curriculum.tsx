import { type FC, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

// --- 1. Import necessary types ---
import type { RootState } from "../../../redux_stores/store"; // Adjust path to your store
import type { CurriculumModule, Week } from "../../../api/courseDetailsData"; // Import types for data
import { selectCourseBySlug } from "../../../features/courseDetail/courseDetailSlice";

// icons
import { CgProfile } from "react-icons/cg";
import { FaChevronDown, FaPlayCircle } from "react-icons/fa";

// --- 2. Define a type for the state ---
interface OpenWeekState {
  moduleIndex: number | null;
  weekIndex: number | null;
}

const Curriculum: FC = () => {
  // --- 3. Type the hooks ---
  const { slug } = useParams<{ slug: string }>();
  const course = useSelector((state: RootState) =>
    selectCourseBySlug(slug)(state)
  );

  // --- 4. Use the state type ---
  const [openWeek, setOpenWeek] = useState<OpenWeekState>({
    moduleIndex: null,
    weekIndex: null,
  });

  if (!course) {
    return <p>Course not found.</p>;
  }

  // Destructure curriculum and the new course details
  const { curriculum, duration, classesPerWeek, level, bonus } = course;

  // --- 5. Type the function parameters ---
  const toggleWeek = (moduleIndex: number, weekIndex: number): void => {
    if (
      openWeek.moduleIndex === moduleIndex &&
      openWeek.weekIndex === weekIndex
    ) {
      setOpenWeek({ moduleIndex: null, weekIndex: null });
    } else {
      setOpenWeek({ moduleIndex, weekIndex });
    }
  };

  const renderCurriculum = () => {
    if (!curriculum || curriculum.length === 0) {
      return <p>No curriculum available for this course.</p>;
    }

    return curriculum.map((module: CurriculumModule, moduleIndex: number) => (
      // --- 6. Use a more robust key ---
      <div
        key={module._id || module.moduleNumber || moduleIndex}
        className="mb-12"
      >
        <div className="text-center mb-10">
          {/* 7. Handle different title properties */}
          <h4 className="mt-10 text-2xl font-semibold text-green-700">
            {module.moduleName || module.module}
          </h4>
          <p>{module.moduleDescription}</p>

          {/* Conditionally render instructor info if it exists */}
          {module.instructor && (
            <div className="mt-4 flex justify-center items-center gap-4 text-gray-600 italic">
              <p>{module.status}</p>
              <p className="flex items-center gap-2">
                <CgProfile /> {module.instructor}
              </p>
            </div>
          )}
        </div>

        {/* --- 8. THE MAIN FIX: Handle both 'weeks' and 'lessons' --- */}
        <div className="mt-5 flex flex-wrap gap-6 justify-center">
          {/* Case 1: The module has a 'weeks' array */}
          {module.weeks &&
            module.weeks.map((week: Week, weekIndex: number) => {
              const isOpen =
                openWeek.moduleIndex === moduleIndex &&
                openWeek.weekIndex === weekIndex;

              return (
                <div
                  key={week.weekNumber}
                  // Week Card Styling
                  className={`w-full md:w-[calc(50%-1.25rem)] bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-xl`}
                >
                  <div
                    className="flex flex-col items-center p-5 cursor-pointer select-none text-center bg-green-50 hover:bg-green-100 transition-colors"
                    onClick={() => toggleWeek(moduleIndex, weekIndex)}
                  >
                    <div className="bg-green-600 text-white py-1.5 px-4 rounded-full text-sm font-semibold mb-2.5 shadow-md">
                      {week.title}
                    </div>
                    <p className="text-sm text-gray-700 mb-2 leading-snug max-w-[90%]">
                      {week.description}
                    </p>
                    <div
                      className={`text-base text-gray-400 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <FaChevronDown />
                    </div>
                  </div>

                  {/* Slide Down Details */}
                  <div
                    className={`transition-all duration-500 ease-in-out overflow-hidden bg-white ${
                      isOpen ? "max-h-96" : "max-h-0"
                    }`}
                  >
                    <div className="p-5 text-left">
                      <div className="flex items-center gap-2 font-medium text-gray-800">
                        <FaPlayCircle size={16} className="text-green-600" />
                        <span>
                          {week.videoInfo.recordedVideos} recorded video
                          {week.videoInfo.recordedVideos > 1 ? "s" : ""}
                        </span>
                      </div>
                      <p className="mt-1.5 text-gray-600 text-sm leading-relaxed max-w-[95%]">
                        {week.videoInfo.videoDescription}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

          {/* Case 2: The module has a 'lessons' array */}
          {module.lessons && (
            <div className="w-full bg-gray-50 rounded-lg p-6 text-left">
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {module.lessons.map((lesson: string, lessonIndex: number) => (
                  <li key={lessonIndex}>{lesson}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    ));
  };

  return (
    <section className="max-w-7xl mx-auto my-16 px-6 antialiased">
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center text-gray-800">
        Curriculum
      </h1>
      {/* New Course Information */}
      <div className="text-center text-gray-700 mb-10 space-y-2">
        {duration && (
          <p className="flex items-center justify-center gap-2">
            <span role="img" aria-label="duration">
              📅
            </span>{" "}
            Duration: {duration}
          </p>
        )}
        {classesPerWeek && (
          <p className="flex items-center justify-center gap-2">
            <span role="img" aria-label="classes">
              📚
            </span>{" "}
            Classes: {classesPerWeek}
          </p>
        )}
        {level && (
          <p className="flex items-center justify-center gap-2">
            <span role="img" aria-label="level">
              👨‍💻
            </span>{" "}
            Level: {level}
          </p>
        )}
        {bonus && (
          <p className="flex items-center justify-center gap-2">
            <span role="img" aria-label="bonus">
              🎁
            </span>{" "}
            Bonus: {bonus}
          </p>
        )}
      </div>
      {renderCurriculum()}
    </section>
  );
};

export default Curriculum;
