import { type FC } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

// --- 1. Import necessary types ---
import { type RootState } from "../../../redux_stores/store"; // Adjust path to your store
import { type Instrument } from "../../../api/courseDetailsData"; // Import the type for an instrument
import { selectCourseBySlug } from "../../../features/courseDetail/courseDetailSlice";

// --- 2. Import IconType for a more accurate type definition ---
import { type IconType } from "react-icons";
import { RiComputerFill, RiUserSettingsFill } from "react-icons/ri";
import { FaQrcode } from "react-icons/fa6";

// --- 3. Type the icon array correctly ---
const iconMaps: IconType[] = [RiComputerFill, FaQrcode, RiUserSettingsFill];

const InstrumentNeeded: FC = () => {
  // --- 4. Type the hooks ---
  const { slug } = useParams<{ slug: string }>();
  const course = useSelector((state: RootState) =>
    selectCourseBySlug(slug)(state)
  );

  if (!course) {
    return <p>Course not found.</p>;
  }

  const { instrument } = course;

  // --- 5. Add a guard clause for the optional instrument array ---
  if (!instrument || instrument.length === 0) {
    return null; // Render nothing if there are no instruments listed
  }

  return (
    // Equivalent to .course-benefits
    <div className="bg-white py-[60px] px-6 text-gray-800 max-w-[1200px] mx-auto text-center">
      {/* Equivalent to .benefits-heading */}
      <h4
        className="
        text-center text-4xl font-bold text-gray-800 mb-11 relative inline-block
        after:content-[''] after:block after:w-[60px] after:h-[3px] after:bg-green-500 after:mt-3 after:mx-auto after:rounded-sm
        "
      >
        What you'll need
      </h4>

      {/* Equivalent to .benefit-list (responsive grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {instrument.map((item: Instrument, index: number) => {
          const IconComponent = iconMaps[index % iconMaps.length];

          return (
            // Equivalent to .benefit-item & .benefit-item:hover
            <div
              key={index}
              className="
              flex items-start text-left bg-green-50 rounded-xl p-6 px-5 shadow-md border border-transparent
              transition-all duration-300 ease-in-out
              hover:-translate-y-1.5 hover:shadow-xl hover:border-green-500
              "
            >
              {/* Equivalent to .benefit-icon */}
              <div className="text-3xl text-green-500 mr-3 flex-shrink-0 mt-1">
                <IconComponent />
              </div>

              {/* Equivalent to .benefit-content */}
              <div className="flex-1">
                {/* 
                  Equivalent to .benefit-description.
                  Using text-base for better visual balance since there is no title.
                */}
                <p className="text-base text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InstrumentNeeded;
