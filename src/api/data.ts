// src/api/data.ts

//i -- Imported images
import DataEntryImg from "../assets/courses/data-entry.png";
import AiLearningImg from "../assets/courses/ai-learning.png";
import FrontendImg from "../assets/courses/frontend-developer.png";
import ReactMasteryImg from "../assets/courses/react-mastery.png";
import FullStackImg from "../assets/courses/fullstack-with-django.png";

// --- Import the raw data from your other file ---
import { coursesRawData } from "./courseDetailsData"; // Adjust path if necessary

// --- 1. Your slugify utility function (now used as a fallback) ---
const slugify = (str: string): string =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

// --- 2. Define a type for the RAW data. (No change here) ---
interface SampleCourse {
  imageSrc: string;
  courseName: string;
  batch: string;
  seatsRemaining: string;
  daysRemaining: string;
}

// --- 3. The FINAL, clean data type. (No change here) ---
export interface CourseData {
  id: string;
  slug: string;
  imageSrc: string;
  courseName: string;
  batch: string;
  seatsRemaining: number;
  daysRemaining: number;
}

// --- 4. Your raw sample data array. (No change here) ---
const sampleData: SampleCourse[] = [
  {
    courseName: "Master Data Entry: Your Gateway to Remote Jobs",
    batch: "Batch 1",
    imageSrc: DataEntryImg,
    seatsRemaining: "20",
    daysRemaining: "30",
  },
  {
    courseName: "Master AI in 30 Days — No Coding Required",
    batch: "Batch 1",
    imageSrc: AiLearningImg,
    seatsRemaining: "20",
    daysRemaining: "30",
  },
  {
    courseName: "Frontend Mastery: From Zero to Pro Developer in 6 Months",
    batch: "Batch 1",
    imageSrc: FrontendImg,
    seatsRemaining: "20",
    daysRemaining: "30",
  },
  {
    courseName: "React Master Course",
    batch: "Batch 4",
    imageSrc: ReactMasteryImg,
    seatsRemaining: "20",
    daysRemaining: "30",
  },
  {
    courseName: "Full Stack with Django",
    batch: "Batch 4",
    imageSrc: FullStackImg,
    seatsRemaining: "20",
    daysRemaining: "30",
  },
];

// --- NEW: Create a lookup object for slugs from the detailed data ---
// This creates an object like: { "Data Entry": "data-entry", "Learning AI to make life easy!": "ai-learning", ... }
const slugLookup = coursesRawData.reduce((acc, course) => {
  acc[course.courseName] = course.slug;
  return acc;
}, {} as Record<string, string>);

// --- 5. Process the raw data using the slug lookup ---
export const courses: CourseData[] = sampleData.map((item, idx) => ({
  ...item,
  id: `course-${idx + 1}`,
  // Use the slug from the lookup object. If not found, use slugify as a backup.
  slug: slugLookup[item.courseName] || slugify(item.courseName),
  seatsRemaining: parseInt(item.seatsRemaining, 10),
  daysRemaining: parseInt(item.daysRemaining, 10),
}));
