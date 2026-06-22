import { useRef } from "react";
import bg from "../../assets/zoom-effect/bg.jpg";
import img1 from "../../assets/zoom-effect/img1.jpg";
import img2 from "../../assets/zoom-effect/img2.jpg";
import img3 from "../../assets/zoom-effect/img3.jpg";
import img4 from "../../assets/zoom-effect/img4.jpg";
import "./style.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const ZoomEffect = () => {
  const bg1 = useRef(null);
  const img_container = useRef(null);
  const img = useRef(null);
  const text1 = useRef(null);
  const text2 = useRef(null);
  const container = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Pin the background
      ScrollTrigger.create({
        trigger: bg1.current,
        pin: bg1.current,
        pinSpacing: false,
        start: "top top",
        endTrigger: ".last",
        end: "bottom bottom",
      });

      // 2. Timeline with a defined end so scrub works
      gsap
        .timeline({
          scrollTrigger: {
            trigger: img_container.current,
            pin: img_container.current,
            scrub: 1,
            start: "top top",
            end: "+=150%", // ← was missing
          },
        })
        .to(img.current, { transform: "translateZ(2200px)" }, 0)
        .to(text1.current, { y: -800 }, "<0.05")
        .to(text2.current, { y: -800 }, "<0.08")
        .fromTo(
          container.current,
          { yPercent: 100, scaleY: 2 },
          { yPercent: 0, scaleY: 1 },
        );

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative">
      <div
        ref={bg1}
        className="bg bg-[#141414] absolute h-screen w-screen z-[-1]"
      ></div>
      <section>
        <div
          ref={img_container}
          className="image-container perspective flex items-center justify-center h-screen w-screen"
        >
          <img
            ref={img}
            className="image object-cover w-full h-full"
            src={bg}
            alt=""
          />
          <div className="absolute text-white flex flex-col items-center justify-center-safe">
            <h1 ref={text1} className="text-[170px] ">
              <span className="text-stroke">Outlook</span> Above
            </h1>
            <p ref={text2} className="opacity-50 w-48 text-[13px] text-center">
              A Showcase of the worls'a best aerial photography
            </p>
          </div>
        </div>
        <div
          ref={container}
          className="container py-12 flex flex-wrap items-center justify-around"
        >
          <div className="col-1 flex flex-col gap-16  translate-y-[30%] pb-8">
            <img className="w-[450px] h-[350px]" src={img1} alt="" />
            <img className="w-[450px] h-[400px]" src={img2} alt="" />
          </div>
          <div className="col-2 flex flex-col gap-16">
            <img className="w-[600px] h-[400px]" src={img3} alt="" />
            <img className="w-[400px] h-[400px] last" src={img4} alt="" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ZoomEffect;
