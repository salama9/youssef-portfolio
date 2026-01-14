import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import EducationSection from '@/components/EducationSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsSection from '@/components/SkillsSection';
import BioinformaticsSection from '@/components/BioinformaticsSection';
import AchievementsSection from '@/components/AchievementsSection';
import CareerInterestsSection from '@/components/CareerInterestsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <SkillsSection />
        <BioinformaticsSection />
        <AchievementsSection />
        <CareerInterestsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;