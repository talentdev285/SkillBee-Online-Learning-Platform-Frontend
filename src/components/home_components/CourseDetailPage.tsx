import CTA from "./CardDetailPageComponents/CTA";
import Curriculum from "./CardDetailPageComponents/Curriculum";
import Features from "./CardDetailPageComponents/Features";
import FrequentQ from "./CardDetailPageComponents/FrequentQ";
import Highlights from "./CardDetailPageComponents/Highlights";
import Instructor from "./CardDetailPageComponents/Instructor";
import InstrumentNeeded from "./CardDetailPageComponents/InstrumentNeeded";
import Outcomes from "./CardDetailPageComponents/Outcomes";
import Overview from "./CardDetailPageComponents/Overview";
import Reviews from "./CardDetailPageComponents/Reviews";
import Tools from "./CardDetailPageComponents/Tools";

const CourseDetailPage = () => {
  return (
    <div className="course-detail-page">
      <section>
        <Overview />
        <Highlights />
        <Features />
        <Curriculum />
        <Tools />
        <CTA />
        <Outcomes />
        <InstrumentNeeded />
        <Instructor />
        <Reviews />
        <FrequentQ />
      </section>
    </div>
  );
};

export default CourseDetailPage;
