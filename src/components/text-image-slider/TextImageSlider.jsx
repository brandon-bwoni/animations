import image1 from "../../assets/text-image-slider/image1.jpeg";
import image2 from "../../assets/text-image-slider/image-2.jpeg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const TextImageSlider = () => {
  useGSAP(() => {
    let tl = gsap.timeline({ repeat: -1 });

    // First container
    tl.fromTo(
      ".text-content1",
      {
        xPercent: -100,
      },
      { xPercent: 0 }
    );

    tl.fromTo(
      ".img-1",
      {
        xPercent: 100,
      },
      { xPercent: 0 },
      "<"
    );

    tl.add(() => {}, "+=3");

    tl.to(".text-content1", {
      xPercent: -100,
    });
    tl.to(
      ".img-1",
      {
        xPercent: -100,
      },
      "<"
    );

    // Second content
    tl.fromTo(
      ".text-content2",
      {
        xPercent: -100,
      },
      { xPercent: 0 }
    );

    tl.fromTo(
      ".img-2",
      {
        xPercent: 100,
      },
      { xPercent: 0 },
      "<"
    );

    tl.add(() => {}, "+=3");

    tl.to(".text-content2", {
      xPercent: -100,
    });
    tl.to(
      ".img-2",
      {
        xPercent: -100,
      },
      "<"
    );
  });

  return (
    <div className="slider-container">
      <div className="slider-wrapper">
        <div className="left">
          <div className="text text-content1">
            <h1>Title</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
          <div className="text text-content2">
            <h1>Title 2</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
        </div>
        <div className="right">
          <div className="img-1">
            <img src={image1} alt="Colosseum" />
          </div>
          <div className="img-2">
            <img src={image2} alt="Sisten Chapelle" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextImageSlider;
