// src/components/CourseList.tsx

import { type FC } from "react";
import { Link } from "react-router-dom";

import CourseCard from "./CourseCard";
import { courses, type CourseData } from "../../api/data";

const CourseList: FC = () => {
  return (
    <div className="bg-slate-100  p-4 sm:p-6 md:p-10 flex flex-col items-center justify-center text-center">
      <br />
      <br />{" "}
      <h1 className="mb-6 text-center text-2xl font-bold text-slate-800 sm:text-3xl">
        Upcoming Live Courses
      </h1>
      <br />
      <br />
      <br />
      {/* 
    Responsive Grid:
    - Mobile (default): 1 column
    - Small screens (sm): 2 columns
    - Large screens (lg): 3 columns
    - Extra-large screens (xl): 4 columns
  */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {/* TypeScript knows `course` is of type `CourseData` */}
        {courses.map((course: CourseData) => (
          <Link
            to={`/courses/${course.slug}`}
            key={course.id}
            // The link styling works well across all screen sizes
            className="block rounded-lg transition-transform duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <CourseCard
              imageSrc={course.imageSrc}
              courseName={course.courseName}
              batch={course.batch}
              seatsRemaining={course.seatsRemaining}
              daysRemaining={course.daysRemaining}
              onSeeDetails={(e) => {
                e.preventDefault();
              }}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CourseList;
