import BookConsultant from "@/components/consultant-section/BookConsultant";
import ConsultantSection from "@/components/consultant-section/ConsultantSection";
import Footer from "@/components/footer/Footer";
import HeroSection from "@/components/hero/HeroSection";
import LearningSection from "@/components/learning-section/LearningSection";
import ManagementSection from "@/components/management-section/ManagementSection";
import Testimonials from "@/components/testimonial-section/Testimonials";
import TrainingPrograms from "@/components/training-section/TrainingPrograms";
import TransformationSection from "@/components/transformation-section/TransformationSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <LearningSection />
      <TrainingPrograms />
      <ManagementSection />
      <TransformationSection />
      <ConsultantSection />
      <BookConsultant />
      <Testimonials />
      <Footer />
    </div>
  );
}
