import React, { useEffect } from 'react';
// Components
import HeroSection from '../../Component/Home/HeroSection';
import FeaturedFoods from '../../Component/Home/FeaturedFoods';
import HowItWorks from '../../Component/Home/HowItWorks';
import OurMission from '../../Component/Home/OurMission';
import ImpactStats from '../../Component/Home/ImpactStats';
import WhyChooseUs from '../../Component/Home/WhyChooseUs';
import BecomePartner from '../../Component/Home/BecomePartner';
import LatestStories from '../../Component/Home/LatestStories';
import FAQSection from '../../Component/Home/FAQSection';
import Testimonials from '../../Component/Home/Testimonials';


const Home = () => {

  return (
    <main>
      <HeroSection />
      <FeaturedFoods />
      <HowItWorks />
      <ImpactStats />
      <OurMission />
      <WhyChooseUs />
      <Testimonials />
      <LatestStories />
      <BecomePartner />
      <FAQSection />
    </main >
  );
};

export default Home;