import Hero from "../components/home_components/Hero";
import CourseList from "../components/home_components/CourseList";
import PromoBanners from "../components/home_components/PromoBanners";
import LiveCourseBenefits from "../components/home_components/LiveCourseBenefits";
import StatsOverview from "../components/home_components/StatsOverview";
import GraduateTestimonial from "../components/home_components/GraduateTestimonial";

import Seo from "../components/common/Seo";

const Home = () => {
  return (
    <>
      <Seo
        title="Home"
        description="Online Learning platform in Bangladesh with provide AI services."
      />
      <Hero />
      <CourseList />

      <PromoBanners />
      <LiveCourseBenefits />
      <StatsOverview />
      <GraduateTestimonial />
    </>
  );
};

export default Home;
