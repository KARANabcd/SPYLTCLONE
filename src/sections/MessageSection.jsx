import React, { useRef, useEffect } from "react"; // <--- useGSAP ki jagah useEffect import kiya
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

const MessageSection = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // React ke rules ke mutabik elements exist karte hain ya nahi check karna safety ke liye sahi hai
    if (!containerRef.current) return;

    // 1. Split Text Setup
    const firstMsgSplit = new SplitType(".first-message", { types: "words" });
    const secMsgSplit = new SplitType(".second-message", { types: "words" });
    const paragraphSplit = new SplitType(".message-content p", { types: "words, lines" });

    // 2. First Message Animation
    const anim1 = gsap.to(firstMsgSplit.words, {
      color: "#faeade",
      ease: "power1.out",
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".message-content",
        start: "top center",
        end: "30% center",
        scrub: true,
        markers: false,
      },
    });

    // 3. Second Message Animation
    const anim2 = gsap.to(secMsgSplit.words, {
      color: "#faeade",
      ease: "power1.out",
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".second-message",
        start: "top center",
        end: "bottom center",
        scrub: true,
        markers: false,
      },
    });

    // 4. Fuel Up Reveal Animation
    const revealTl = gsap.timeline({
      delay: 1,
      scrollTrigger: {
        trigger: ".msg-text-scroll",
        start: "top 60%",
        markers: false,
      },
    });

    revealTl.to(".msg-text-scroll", {
      duration: 1,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      ease: "circ.inOut",
    });

    // 5. Paragraph Animation
    const paragraphTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".message-content p",
        start: "top center",
        markers: false,
      },
    });

    paragraphTl.to(paragraphSplit.words, {
      yPercent: 300,
      rotate: 3,
      ease: "power1.inOut",
      duration: 1,
      stagger: 0.01,
    });

    // Cleanup: Jab component unmount ho, toh memory leaks se bachne ke liye animations kill kar do
    return () => {
      anim1.scrollTrigger?.kill();
      anim2.scrollTrigger?.kill();
      revealTl.scrollTrigger?.kill();
      paragraphTl.scrollTrigger?.kill();
      firstMsgSplit.revert();
      secMsgSplit.revert();
      paragraphSplit.revert();
    };
  }, []); // Empty array matlab yeh page load hote hi ek baar chalega

  return (
    <section ref={containerRef} className='message-content'>
      <div className='container mx-auto flex-center py-28 relative'>
        <div className='w-full h-full'>
          <div className='msg-wrapper'>
            <h1 className='first-message'> stir up your fearless past and </h1>
            
            <div 
              style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }} 
              className='msg-text-scroll'
            >
              <div className='bg-light-brown md:pb-5 pb-3 px-5'>
                <h2 className='text-red-brown'> Fuel Up</h2>
              </div>
            </div>

            <h1 className='second-message'> Your future with every gulp of perfect protein</h1>
          </div>

          <div className='flex-center md:mt-20 mt-10'>
            <div className='max-w-md px-10 flex-center overflow-hidden'>
              <p>
                Rev up your rebel spirit and feed the adventure of life with SPYLT, where you’re one chug away from epic nostalgia and fearless fun.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MessageSection;
