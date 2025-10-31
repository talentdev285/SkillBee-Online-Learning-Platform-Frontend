import { type FC } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

// --- 1. Import necessary types ---
import { type RootState } from "../../../redux_stores/store"; // Adjust path to your store
import { type Cta } from "../../../api/courseDetailsData"; // Import the type for a single CTA item
import { selectCourseBySlug } from "../../../features/courseDetail/courseDetailSlice";

// --- 2. Import IconType for accurate typing ---
import { type IconType } from "react-icons";
import { FaCalendarMinus, FaProjectDiagram } from "react-icons/fa";
import { RiUserCommunityFill } from "react-icons/ri";
import { GiProgression, GiLifeBar } from "react-icons/gi";
import { SiStreamlabs, SiReadthedocs } from "react-icons/si";
import { GrCertificate } from "react-icons/gr";

// --- 3. Type the icon map correctly ---
const iconMap: { icon: IconType }[] = [
  { icon: FaCalendarMinus },
  { icon: SiStreamlabs },
  { icon: FaProjectDiagram },
  { icon: GiProgression },
  { icon: RiUserCommunityFill },
  { icon: GiLifeBar },
  { icon: SiReadthedocs },
  { icon: SiReadthedocs }, // It's okay to have duplicates
  { icon: GrCertificate },
];

const CTA: FC = () => {
  // --- 4. Type the hooks ---
  const { slug } = useParams<{ slug: string }>();
  const course = useSelector((state: RootState) =>
    selectCourseBySlug(slug)(state)
  );

  if (!course) {
    return <p>Course not found.</p>;
  }

  const { cta } = course;

  // --- 5. Add a guard clause for missing CTA data ---
  if (!cta || (Array.isArray(cta) && cta.length === 0)) {
    return null; // Render nothing if there's no CTA data
  }

  // --- 6. Normalize the 'cta' data into an array ---
  const ctaArray: Cta[] = Array.isArray(cta) ? cta : [cta];

  return (
    // Formerly .course-benefits
    <div className="bg-white py-16 px-6 font-sans text-gray-800 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Formerly .benefits-heading and its ::after pseudo-element */}
        <div className="text-center mb-12 md:mb-16">
          <h4 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            What you will get in the course
          </h4>
          <div className="mx-auto mt-4 h-[3px] w-16 rounded bg-green-500" />
        </div>

        {/* Formerly .benefit-list - responsive grid */}
        <div className="grid grid-cols-1 gap-6 text-left md:grid-cols-2 lg:grid-cols-3 xl:gap-8">
          {ctaArray.map((item: Cta, index: number) => {
            const IconComponent = iconMap[index]?.icon;
            const titleText = item.title || item.text;
            const descriptionText = item.description || item.buttonText;

            return (
              // Formerly .benefit-item with hover and transition effects
              <div
                key={item._id || index}
                className="flex items-start rounded-2xl border border-transparent bg-green-50 p-6 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-green-400 hover:shadow-xl"
              >
                {/* Formerly .benefit-icon */}
                {IconComponent && (
                  <div className="mr-4 mt-1 flex-shrink-0 text-3xl text-green-500">
                    <IconComponent />
                  </div>
                )}
                {/* Formerly .benefit-content */}
                <div className="flex-1">
                  {/* Formerly .benefit-title */}
                  {titleText && (
                    <h4 className="mb-2 text-lg font-semibold text-gray-900">
                      {titleText}
                    </h4>
                  )}
                  {/* Formerly .benefit-description */}
                  {descriptionText && (
                    <p className="text-base leading-relaxed text-gray-600">
                      {descriptionText}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CTA;
