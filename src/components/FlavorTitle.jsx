import React, { useEffect } from "react"; // 1. useGSAP ki jagah useEffect import kiya
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Plugins register karna zaroori hai
gsap.registerPlugin(ScrollTrigger, SplitText);

const FlavorTitle = () => {

  // useGSAP ke crash se bachne ke liye standard useEffect use kar rahe hain
  useEffect(() => {
    // 1. Split Text instances create karein
    const firstTextSplit = SplitText.create(".first-text-split h1", {
      type: "chars",
    });

    const secondTextSplit = SplitText.create(".second-text-split h1", {
      type: "chars",
    });

    // 2. Animations
    gsap.from(firstTextSplit.chars, {
      yPercent: 200,
      stagger: 0.02,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 30%",
        markers: true, // debug marks
      },
    });

    gsap.to(".flavor-text-scroll", {
      duration: 1,
      clipPath: "polygon(0 0, 100% 0%, 100% 98%, 0% 100%)",
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top",
      },
    });

    gsap.from(secondTextSplit.chars, {
      yPercent: 200,
      stagger: 0.02,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 30%",
        markers: true, // debug marks
      },
    });

    // Cleanup: Component unmount hote hi text ko normal karein aur memory leak bachayein
    return () => {
      firstTextSplit.revert();
      secondTextSplit.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill()); // Saare scroll triggers saaf
    };
  }, []); // Empty array matlab yeh component load hote hi chalega ek baar

  return (
    <section className="flavor-section" style={{ minHeight: "100vh", width: "100%" }}>
      <div className="general-title col-center h-full 2xl:gap-32 xl:gap-24 gap-16">

        <div className="overflow-hidden 2xl:py-0 py-3 first-text-split">
          <h1>We have 6</h1>
        </div>

        <div className="flavor-text-scroll">
          <div className="bg-mid-brown pb-5 2xl:pt-0 pt-3 2xl:px-5 px-3">
            <h2 className="text-milk">Freaking</h2>
          </div>
        </div>

        <div className="overflow-hidden 2xl:py-0 py-3 second-text-split">
          <h1>declicious flavors</h1>
        </div>

      </div>
    </section>
  );
};

export default FlavorTitle;