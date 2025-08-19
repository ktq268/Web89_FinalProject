import Banner from "../components/Banner.jsx";
import TopCategories from "../components/TopCategories.jsx";
import FeaturedCourses from "../components/FeaturedCourses.jsx";
import StudentFeedback from "../components/StudentFeedback.jsx";
import CtaSection from "../components/ctaSection.jsx";
export default function Home() {
  return (
    <div className="">
      <Banner />
      <TopCategories />
      <FeaturedCourses/>
      <CtaSection/>
      <StudentFeedback/>
      
    </div>
  );
}
