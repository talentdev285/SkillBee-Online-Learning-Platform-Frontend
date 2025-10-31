// src/features/courses/courseDetailSlice.ts

import { createSlice } from "@reduxjs/toolkit";
import { type RootState } from "../../redux_stores/store"; // Adjust path if needed

// --- CORRECTED IMPORT ---
import { courses, type Course } from "../../api/courseDetailsData"; // Adjust path

// --- Define the shape of this slice's state ---
interface CourseDetailState {
  courses: Course[];
}

// --- Type the initial state ---
// Use the correctly named 'courses' variable from the import.
const initialState: CourseDetailState = {
  courses: courses,
};

const courseDetailSlice = createSlice({
  name: "courseDetail",
  initialState,
  reducers: {
    // No changes needed here. Your structure is fine.
  },
});

export const selectCourses = (state: RootState): Course[] =>
  state.courseDetail.courses;

export const selectCourseBySlug =
  (slug: string | undefined) =>
  (state: RootState): Course | undefined => {
    if (!slug) {
      return undefined;
    }
    return state.courseDetail.courses.find((course) => course.slug === slug);
  };

export default courseDetailSlice.reducer;
