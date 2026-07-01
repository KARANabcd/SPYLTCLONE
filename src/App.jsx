import React, { useEffect } from 'react'
import NavBar from "./components/NavBar.jsx";
import HeroSection from "./sections/HeroSection.jsx";
import ScrollTrigger from "gsap/ScrollTrigger";
import MessageSection from "./sections/MessageSection.jsx"
import FlavorSection from './sections/FlavorSection.jsx';
import { gsap } from "gsap";
import ScrollSmoother from "gsap/ScrollSmoother";
import NutritionSection from './sections/NutritionSection.jsx';
import BenefitSection from './sections/BenefitSection.jsx';
import TestimonialSection from "./sections/TestimonialSection.jsx";
import { useGSAP } from '@gsap/react';


gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

const App = () => {
  useGSAP: {
    () => {
      ScrollSmoother.create({
        smooth: 3,
        effects: true,
      });
    }
  }
  return (
    <main>
      <NavBar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <HeroSection />
          <MessageSection />
          <FlavorSection />
          <NutritionSection/>
         <div>
           <BenefitSection/>
           <TestimonialSection/>
         </div>
        </div>
      </div>

      <div className='h-dvh border border-red-500'></div>
    </main>
  )
}

export default App

