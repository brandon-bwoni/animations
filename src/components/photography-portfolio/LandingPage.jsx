import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import "./styles.css";

let images = [
  { id: 1, img: "./images/image1.jpg" },
  { id: 2, img: "./images/image2.jpg" },
  { id: 3, img: "./images/image3.jpg" },
  { id: 5, img: "./images/image5.jpg" },
  { id: 6, img: "./images/image6.png" },
  { id: 7, img: "./images/image7.jpg" },
];

gsap.registerPlugin(useGSAP, ScrollTrigger);

const random = (min, max) => {
  // Generates a random number between any two numbers you give
  return min + (min, max) * Math.random();
};

const LandingPage = () => {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".section-1",
        start: "top top",
        end: "bottom center",
        pin: true,
        scrub: 1,
      },
    });

    gsap.utils.toArray(".img").forEach((target) => {
      tl.to(
        target,
        {
          x: random(-2000, 2000),
          y: random(-1000, 1000),
          rotation: random(-700, 700),
          scale: 0,
        },
        0,
      );
    });

    gsap.to(".txt", {
      scale: 0,
      scrollTrigger: {
        start: () => tl.scrollTrigger.end,
        end: "+=47%",
        pint: ".txt",
        pinType: "transform",
        scrub: 1,
      },
    });
  });

  return (
    <>
      {/* Navigation bar */}
      <nav>
        <div className="logo">DR</div>
        <ul className="menu">
          <li>About</li>
          <li>Work</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero section */}
      <section className="section-1">
        <div className="text-container">
          <p className="txt">PHOTOGRAPHY</p>
        </div>
        <div className="container">
          {images.map((image, id) => (
            <img
              key={id}
              src={image.img}
              alt={image.img.toString()}
              className="img"
            />
          ))}
        </div>
      </section>

      {/* About section */}
      <section className="about-section">
        <div className="about">
          <div className="img-container">
            <div className="img-holder">
              <div className="top-left"></div>
              <div className="bottom-right"></div>
              {/* <img src="" alt="background image" /> */}
              <img
                src="./images/profile.png"
                alt="Profile image"
                className="self-img"
              />
            </div>
          </div>
          <div className="text-content">
            <h1 className="name">
              Dominic <br /> Russo
            </h1>
            <p className="desc">
              Award-winning photographer specializing in urban landscapes and
              architectural photography with 15 years of industrial experience.
              Published in National Geographic and Architectural digest.
            </p>
          </div>
        </div>
      </section>

      {/* Work section */}
      <section className="work-section">
        <h1>WORKS</h1>
        <div className="boxes-container">
          <div className="box box-1">
            <div
              className="work-img"
              style={{ backgroundImage: "url(./images/image6.png)" }}
            >
              <h1>Wedding</h1>
            </div>
          </div>
          <div className="box box-2">
            <div
              className="work-img"
              style={{ backgroundImage: "url(./images/image5.jpg)" }}
            >
              <h1>Marketing</h1>
            </div>
          </div>
          <div className="box box-3">
            <div
              className="work-img"
              style={{ backgroundImage: "url(./images/image3.jpg)" }}
            >
              <h1>Special Events</h1>
            </div>
          </div>
          <div className="box box-4">
            <div
              className="work-img"
              style={{ backgroundImage: "url(./images/image2.jpg)" }}
            >
              <h1>Landscapes</h1>
            </div>
          </div>
          <div className="box box-5">
            <div
              className="work-img"
              style={{ backgroundImage: "url(./images/image1.jpg)" }}
            >
              <h1>Architecture</h1>
            </div>
          </div>
          <div className="box box-6">
            <div
              className="work-img"
              style={{ backgroundImage: "url(./images/image7.jpg)" }}
            >
              <h1>Potrait</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-content">
          <div className="contact-text">
            <p>Let's Do</p>
            <p>Something</p>
            <p>Together</p>
          </div>
          <button>CONTACT</button>
          <div class="social-media">
            <i class="fa-brands fa-instagram"></i>
            <i class="fa-brands fa-pinterest"></i>
            <i class="fa-brands fa-dribble"></i>
          </div>
        </div>

        <footer>
          <div className="logo">DR</div>
          <div>NY.US</div>
          <p>&copy; 2024 All Rights Reserved</p>
        </footer>
      </section>
    </>
  );
};

export default LandingPage;
