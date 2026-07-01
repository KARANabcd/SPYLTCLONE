import { useRef, useEffect } from "react"; // 1. useGSAP ki jagah useEffect import kiya
import { cards } from "../constants";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TestimonialSection = () => {
  const containerRef = useRef(null);
  const vdRef = useRef([]);

  // 2. Standard useEffect ka use kiya jo kabhi crash nahi hota
  useEffect(() => {
    // gsap.context se hum wahi scoping ka maza le sakte hain jo useGSAP deta hai
    let ctx = gsap.context(() => {
      
      gsap.set(".testimonials-section", {
        marginTop: "-140vh",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".testimonials-section",
          start: "top bottom",
          end: "200% top",
          scrub: true,
        },
      });

      tl.to(".first-title", { xPercent: 70 })
        .to(".sec-title", { xPercent: 25 }, "<")
        .to(".third-title", { xPercent: -50 }, "<");

      const pinTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".testimonials-section",
          start: "10% top",
          end: "200% top",
          scrub: 1.5,
          pin: true,
        },
      });

      pinTl.from(".vd-card", {
        yPercent: 150,
        stagger: 0.2,
        ease: "power1.inOut",
      });

    }, containerRef); // <-- Yeh containerRef scoping ka kaam karega

    // 3. Cleanup function: Jab page badle toh animation reset ho jaye
    return () => ctx.revert(); 
  }, []); 

  const handlePlay = (index) => {
    const video = vdRef.current[index];
    if (video) video.play().catch(err => console.log("Video play blocked:", err));
  };

  const handlePause = (index) => {
    const video = vdRef.current[index];
    if (video) video.pause();
  };

  return (
    <section ref={containerRef} className="testimonials-section relative">
      <div className="absolute size-full flex flex-col items-center pt-[5vw]">
        <h1 className="text-black first-title">What's</h1>
        <h1 className="text-light-brown sec-title">Everyone</h1>
        <h1 className="text-black third-title">Talking</h1>
      </div>

      <div className="pin-box">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`vd-card ${card.translation || ''} ${card.rotation || ''}`}
            onMouseEnter={() => handlePlay(index)}
            onMouseLeave={() => handlePause(index)}
          >
            <video
              ref={(el) => (vdRef.current[index] = el)}
              src={card.src}
              playsInline
              muted
              loop
              className="size-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;