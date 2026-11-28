import {
  AimSection,
  FAQ,
  Featured,
  GlobalReach,
  HeroSection,
  IntroSection,
  QualitySection,
  SolutionsSection,
  WellnessSection,
} from '@/components';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <Featured />
      <AimSection />
      <SolutionsSection />
      <QualitySection />
      <WellnessSection />
      <IntroSection />
      <GlobalReach />
      <FAQ />
    </main>
  );
}
