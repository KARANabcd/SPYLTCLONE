import React, { useEffect, useRef } from 'react'
import ClipPathTitle from '../components/ClipPathTitle';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VideoPinSection from "../components/VideoPinSection";


// ScrollTrigger ko register kiya
gsap.registerPlugin(ScrollTrigger);

const BenefitSection = () => {
  const containerRef = useRef(null); // Pure section ko track karne ke liye ref

  useEffect(() => {
    // gsap.context saare animations ko safe rakhta hai aur double-render par duplicate nahi hone deta
    let ctx = gsap.context(() => {
      
      const revealTl = gsap.timeline({
        delay: 1,
        scrollTrigger: {
          trigger: ".benefit-section",
          start: "top 60%",
          end: "top top",
          scrub: 1.5,
          markers: false, // Output check karne ke baad ise false kar dena
        },
      });

      revealTl
        .to(".benefit-section .first-title", {
          duration: 1,
          opacity: 1,
          clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
          ease: "circ.out",
        })
        .to(".benefit-section .second-title", {
          duration: 1,
          opacity: 1,
          clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
          ease: "circ.out",
        })
        .to(".benefit-section .third-title", {
          duration: 1,
          opacity: 1,
          clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
          ease: "circ.out",
        })
        .to(".benefit-section .fourth-title", {
          duration: 1,
          opacity: 1,
          clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
          ease: "circ.out",
        });

    }, containerRef); // Scope sirf is container ke andar rahega

    // Cleanup: Component unmount hote hi animation kill ho jayega, memory leak nahi hogi
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className='benefit-section'>
      <div className='container mx-auto pt-20'>
        <div className='col-center'>
          <p className='text-center'>Unlock the Advantages: <br />
            Example the key Benefits of Choosing SPYLT
          </p>
          
          <div className='mt-20 col-center'>
            <ClipPathTitle
              title={'shelf stable'}
              color={"#faeade"}
              bg={"#c88e64"}
              className={"first-title"}
              bordercolor={"#222123"}
            />
            <ClipPathTitle
              title={"Protein + Caffeine"}
              color={"#222123"}
              bg={"#faeade"}
              className={"second-title"}
              bordercolor={"#222123"}
            />
            <ClipPathTitle
              title={"Infinitely recyclable"}
              color={"#faeade"}
              bg={"#7F3B2D"}
              className={"third-title"}
              bordercolor={"#222123"}
            />
            <ClipPathTitle
              title={"Lactose free"}
              color={"#2E2D2F"}
              bg={"#FED775"}
              className={"fourth-title"}
              bordercolor={"#222123"}
            />
          </div>
          
          <div className="md:mt-0 mt-10">
            <p> And much more ...</p>
          </div>
        </div>
      </div>

      <div className='ralativ overlay-box'>
         <VideoPinSection />
      </div>
    </section>
  );
};

export default BenefitSection;