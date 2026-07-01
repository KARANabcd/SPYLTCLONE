
import React, { useEffect } from 'react'; 
import { gsap } from "gsap"; 
import { ScrollTrigger } from "gsap/ScrollTrigger"; // <-- 1. ScrollTrigger import kiya
import SplitType from 'split-type'; 

// <-- 2. GSAP ko bataya ki hum ScrollTrigger plugin use kar rahe hain
gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  
  useEffect(() => {
    // 1. Text ko characters me split karenge
    const titleSplit = new SplitType(".hero-title", {
      types: "chars",
    });

    // 2. Split huyen characters ko animate karenge
    gsap.from(titleSplit.chars, {
      y: 100,          
      opacity: 0,      
      duration: 0.8,   
      stagger: 0.05,   
      ease: "power4.out"
    });

    // 3. Sub-title ke clip-path ko animate karenge
    gsap.to(".hero-text-scroll", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", 
      duration: 1,
      delay: 0.5,
      ease: "power2.out"
    });

    // 4. ScrollTrigger Timeline (Ab ye useEffect ke andar hai, toh HTML mil jayega!)
    const heroTl = gsap.timeline({
      scrollTrigger: {         // <-- S small rahega jab property banate hain
        trigger: ".hero-container",
        start: "1% top",
        end: "bottom",
        scrub: true,
        markers: true,         // Ye aapko screen par start/end points dikhayega debug karne ke liye
      },
    });

    heroTl.to(".hero-container" , {
      rotate: 7,
      scale: 0.9,
      yPercent: 30,
      ease: "power2.out",
    });

    // Cleanup function: Jab component change ho toh memory leak na ho
    return () => {
      titleSplit.revert();
      ScrollTrigger.getAll().forEach(t => t.kill()); // Purane triggers ko kill karne ke liye
    };
  }, []); // Empty array ka matlab sab kuch HTML load hone ke BAAD chalega

  return (
    <section className='bg-main-bg w-full overflow-hidden'>
      <div className='hero-container origin-center'> 
        <img 
          src="images/static-img.png" 
          alt="hero-img" 
          className='absolute bottom-0 left-1/2 -translate-x-1/2 object-auto scale-100 md:scale-150' 
        />
        <div className='hero-content'>
          <div className='overflow-hidden'>
            <h1 className='hero-title'>Freaking Delicious</h1>
          </div>
          
          <div 
            style={{
              clipPath: 'polygon(50% 0, 50% 0, 50% 100%, 50% 100%)',
            }}
            className='hero-text-scroll'
          >
            <div className='hero-subtitle'>
              <h1>protein + caffeine</h1>
            </div>
          </div>
          
          <h2>Live life to the fullest with SPYLT: Shatter boredom and embrace your inner kid with every deliciously smooth chug.</h2>

          <div className='hero-button'>
            <p>Chug a SPYLT</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;