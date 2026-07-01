import { useEffect } from "react"; // `@gsap/react` ki jagah standard useEffect use kiya
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VideoPinSection = () => {
  useEffect(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".vd-pin-section",
          start: "-15% top",
          end: "200% top",
          scrub: 1.5,
          pin: true,
        },
      });

      tl.to(".video-box", {
        clipPath: "circle(100% at 50% 50%)",
        ease: "power1.inOut",
      });
    });

    // Cleanup function: Jab component unmount hoga toh animations kill ho jayenge
    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []); // Empty dependency array taaki yeh sirf ek baar chale

  return (
    <section className="vd-pin-section w-full min-h-screen relative overflow-hidden">
      <div className="size-full video-box [clip-path:circle(100%_at_50%_50%)] md:[clip-path:circle(6%_at_50%_50%)]">
        <video 
          src="videos/pin-video.mp4" 
          className="w-full h-full object-cover" 
          playsInline 
          muted 
          loop 
          autoPlay 
        />

        <div className="abs-center md:scale-100 scale-200">
          <img src="images/circle-text.svg" alt="" className="spin-circle" />
          <div className="play-btn">
            <img
              src="images/play.svg"
              alt=""
              className="size-[3vw] ml-[.5vw]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoPinSection;