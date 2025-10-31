// components/GraduateTestimonial.js

import TestimonialCard from "./TestimonialCard";

const testimonials = [
  {
    quote:
      "Skillbee's specialty is that they focus more on design psychology than design...",
    name: "Shafayet Rana",
    batch: "UX/UI Batch 6",
    initials: "SR",
  },
  {
    quote:
      "The mentorship and support classes really helped me land a job quickly!",
    name: "Amina Karim",
    batch: "Fullstack Batch 4",
    initials: "AK",
  },
  {
    quote:
      "I loved the job-focused approach. The CV review sessions were a game-changer.",
    name: "Javed Khan",
    batch: "Data Science Pro",
    initials: "JK",
  },
  {
    quote:
      "Skillbee's specialty is that they focus more on design psychology than design...",
    name: "Shafayet Rana",
    batch: "UX/UI Batch 6",
    initials: "SR",
  },
  {
    quote:
      "The mentorship and support classes really helped me land a job quickly!",
    name: "Amina Karim",
    batch: "Fullstack Batch 4",
    initials: "AK",
  },
  {
    quote:
      "I loved the job-focused approach. The CV review sessions were a game-changer.",
    name: "Javed Khan",
    batch: "Data Science Pro",
    initials: "JK",
  },
  // Add more testimonials as needed
];

export default function GraduateTestimonial() {
  return (
    <section className="bg-[#f7fff7] px-10 py-20 text-center">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#084d23] mb-4">
            See what Skillbee graduates are saying
          </h2>
          <p className="text-xl text-[#2e3a25]">
            See what some of the more than 2,000 graduates who have found jobs
            are saying
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {testimonials.map((item, index) => (
            <TestimonialCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
