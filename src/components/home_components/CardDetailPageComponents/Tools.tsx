import { type FC } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

// --- 1. Import Redux and Data types ---
import { type RootState } from "../../../redux_stores/store"; // Adjust path to your store
// --- UPDATED: Modified Tool type to include 'icon' property ---
export interface Tool {
  name: string;
  icon: string; // Add icon property for image URL
}

import { selectCourseBySlug } from "../../../features/courseDetail/courseDetailSlice";

// --- REMOVED: IconKey, nameToIconKey, iconMap, and react-icons imports ---
// --- No longer needed as we'll use image URLs directly ---

// --- Define a type guard (No changes here, just ensures 'tool' is of the updated Tool type) ---
const isToolObject = (tool: Tool | string): tool is Tool => {
  return (
    typeof tool === "object" &&
    tool !== null &&
    "name" in tool &&
    "icon" in tool
  );
};

// --- Updated Component with New UI and Image Icons ---
const Tools: FC = () => {
  const { slug } = useParams<{ slug: string }>();

  // --- 4. Use typed Redux hook (No changes here) ---
  const course = useSelector((state: RootState) =>
    selectCourseBySlug(slug)(state)
  );

  if (!course) {
    return <p>Course not found.</p>;
  }

  // --- 5. Safely filter the tools array (No changes here) ---
  const toolList = course.tools?.filter(isToolObject);

  return (
    // Section with a dynamic background and spacing
    <section className="relative overflow-hidden bg-bg py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      {/* Subtle diagonal stripe pattern for added texture */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/30 to-blue-100/30 -skew-y-3 z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-tl from-white/20 to-transparent z-0"></div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Centered header with a more descriptive subheading */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h4 className="mb-12 text-3xl font-bold text-gray-900 md:text-4xl">
            Key Tools & Technologies
          </h4>
          <p className="mt-6 text-xl leading-relaxed text-[var(--color-accent)] font-medium">
            Master the industry-standard software and platforms to excel in your
            field.
          </p>
        </div>

        {/* A responsive grid for the tools, providing a structured layout */}
        <div className="mx-auto grid max-w-lg grid-cols-1 gap-6 sm:grid-cols-2 md:max-w-none lg:grid-cols-3 xl:grid-cols-4">
          {toolList.map((tool, index) => {
            // Define a dynamic color for the icon background
            const iconBgColor = [
              "bg-indigo-600",
              "bg-blue-600",
              "bg-green-600",
              "bg-purple-600",
              "bg-pink-600",
            ][index % 5]; // Cycles through 5 colors

            return (
              // Enhanced Tool Card: modern design, stronger hover effect
              <div
                key={index}
                className="group relative flex items-center gap-4 rounded-2xl bg-white p-6 shadow-lg transition-all duration-500 ease-in-out transform hover:-translate-y-3 hover:shadow-2xl border border-gray-100 overflow-hidden cursor-pointer"
              >
                {/* Dynamic background element for hover effect */}
                <div
                  className={`absolute inset-0 rounded-2xl ${iconBgColor} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                ></div>

                {/* Icon wrapper with a dynamic colored background */}
                <div
                  className={`relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl ${iconBgColor} text-white shadow-md group-hover:shadow-lg transition-all duration-300`}
                >
                  {/* --- UPDATED: Use <img> tag for the icon from tool.icon URL --- */}
                  <img
                    src={tool.icon}
                    alt={`${tool.name} icon`}
                    className="h-8 w-8 object-contain" // Use object-contain to ensure the image fits
                  />
                </div>
                {/* Tool name with adjusted typography */}
                <p className="relative z-10 text-lg font-semibold text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
                  {tool.name}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Tools;
