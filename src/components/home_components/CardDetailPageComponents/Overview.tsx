import { type FC } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

// --- Redux Imports ---

import { type RootState } from "../../../redux_stores/store";
import { selectCourseBySlug } from "../../../features/courseDetail/courseDetailSlice";

const Overview: FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const course = useSelector((state: RootState) =>
    selectCourseBySlug(slug)(state)
  );

  if (!course) {
    return <p>Course not found.</p>;
  }

  const { overview } = course;

  // --- Updated Logic for Enroll Now ---

  if (typeof overview === "object" && overview !== null) {
    return (
      <div
        className="flex w-full max-w-[1300px] flex-col my-10 mx-auto px-4 gap-8
                     lg:flex-row lg:flex-nowrap lg:items-stretch lg:justify-center lg:gap-10 lg:px-5"
      >
        {/* --- TEXT CONTENT SECTION --- */}
        <div
          className="flex flex-col justify-center text-[#1b3b1b]
                       lg:flex-none lg:basis-1/2 lg:py-12 lg:px-10 lg:order-1"
        >
          <h2
            className="mb-6 text-center text-3xl font-black leading-tight text-[#084d23]
                         sm:text-4xl
                         lg:text-left lg:text-[44px] lg:leading-[1.15]"
          >
            {overview.title}
            <span className="font-bold italic bg-gradient-to-r from-[#6cd96c] to-[#33a833] bg-clip-text text-transparent">
              &nbsp;{overview.highlight}
            </span>
          </h2>

          <p
            className="mb-4 text-center text-lg leading-relaxed text-[#276327]
                         lg:text-left lg:mb-[18px] lg:leading-[1.7]"
          >
            {overview.shortNote}
          </p>
          <p
            className="mb-4 text-center text-lg leading-relaxed text-[#276327]
                         lg:text-left lg:mb-[18px] lg:leading-[1.7]"
          >
            {overview.description}
          </p>

          <div className="flex flex-wrap justify-center gap-4 my-6 lg:justify-start">
            {overview.features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-1 basis-[240px] items-center gap-3 rounded-[20px] border-[1.5px] border-[#6cd96c] py-[14px] px-6 text-base font-semibold text-[#084d23] cursor-default transition-colors duration-300 hover:border-[#33a833] hover:bg-[#e6ffe6]"
              >
                <img
                  src={feature.icon}
                  alt={feature.text}
                  className="w-6 h-6"
                />
                {feature.text}
              </div>
            ))}
          </div>

          {/* --- Enroll Now Button with Updated Logic --- */}
          <div className="mt-auto flex flex-wrap items-center justify-center gap-5 lg:justify-start">
            <Link to={`/payment/${course.slug}`}>
              <button className="select-none rounded-full bg-gradient-to-tr from-[#33a833] to-[#6cd96c] py-[14px] px-10 text-lg font-bold text-white no-underline shadow-[0_6px_20px_rgba(51,168,51,0.5)] transition-all duration-300 ease-in-out tracking-wide hover:scale-110 hover:from-[#47c247] hover:to-[#8aea7f] hover:shadow-[0_10px_30px_rgba(71,194,71,0.7)]">
                {overview.action.buttonText}
              </button>
            </Link>
            <div className="whitespace-nowrap text-[28px] font-extrabold tracking-wide text-[#1a491a]">
              {overview.action.price}
            </div>
          </div>
        </div>

        {/* --- IMAGE SECTION --- */}
        <div
          className="relative flex flex-none items-center justify-center
                       lg:basis-1/2 lg:min-h-[480px] lg:order-2"
        >
          <img
            src={overview.image}
            alt={`Illustration for ${course.courseName}`}
            className="h-full w-full rounded-[14px] object-cover shadow-[0_8px_24px_rgba(51,168,51,0.35)] transition-all duration-350 ease-in-out lg:hover:scale-[1.06] lg:hover:brightness-[1.07]"
          />
        </div>
      </div>
    );
  }

  if (typeof overview === "string") {
    return (
      <div
        className="prose prose-base max-w-4xl mx-auto my-10 px-4 sm:px-6 lg:prose-lg"
        dangerouslySetInnerHTML={{ __html: overview }}
      />
    );
  }

  return <p>Overview not available for this course.</p>;
};

export default Overview;
