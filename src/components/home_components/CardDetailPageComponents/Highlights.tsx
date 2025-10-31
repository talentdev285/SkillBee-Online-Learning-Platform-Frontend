import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { selectCourseBySlug } from "../../../features/courseDetail/courseDetailSlice";

const Highlights = () => {
  const { slug } = useParams();
  const course = useSelector(selectCourseBySlug(slug));

  if (!course) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-slate-500">Course not found.</p>
      </div>
    );
  }

  const { highlights } = course;
  if (!highlights || highlights.length === 0) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-slate-500">No highlights available.</p>
      </div>
    );
  }

  return (
    <section
      className="
        grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] 
        gap-6 items-stretch justify-center 
        my-12 mx-auto w-full max-w-[1300px] px-6
        font-sans
      "
    >
      {highlights.map((item, index) => (
        <div
          key={index}
          className="
            flex flex-col justify-between
            bg-white dark:bg-slate-800
            border-2 border-slate-200 dark:border-slate-700
            rounded-2xl p-7
            shadow-[0_6px_18px_rgba(108,217,108,0.12)]
            transition-all duration-300 ease-in-out cursor-default
            
            hover:-translate-y-1.5 hover:shadow-[0_12px_24px_rgba(76,180,76,0.25)] hover:border-green-400
            
            focus-within:-translate-y-1.5 focus-within:shadow-[0_12px_24px_rgba(76,180,76,0.25)] focus-within:border-green-400 focus-within:outline-none
            
            focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-green-500
          "
        >
          <div className="batch-info-header-and-detail">
            <div className="flex items-center gap-3 mb-3">
              {item.icon && (
                <img
                  src={item.icon}
                  alt={`${item.label} Icon`}
                  className="w-6 h-6 flex-shrink-0" // Sized the icon appropriately
                />
              )}
              <span
                className="
                  font-bold text-lg text-slate-800 dark:text-slate-100 
                  [text-shadow:0_1px_2px_rgba(0,0,0,0.05)]
                "
              >
                {item.label}
              </span>
            </div>
            <div
              className="
                text-[17px] leading-relaxed text-slate-600 dark:text-slate-400
                flex-grow
              "
            >
              {item.value}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Highlights;
