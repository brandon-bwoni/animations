import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Header = () => {
  let sections = gsap.utils.toArray("[data-color]");

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.defaults({
      toggleActions: "play none none reverse",
    });

    gsap.to(".img-bg1", {
      rotation: 360,
      scrollTrigger: {
        trigger: ".img-bg1",
        start: "top top",
        pinSpacing: false,
        scrub: 2,
      },
    });

    gsap.from(".txt-content h1", {
      y: 300,
      duration: 1.5,
      opacity: 0,
      scrollTrigger: {
        trigger: ".txt-content h1",
        start: "top center+=350",
      },
    });

    // Sections animations
    sections.forEach((section) => {
      let [bgColor, color] = section.getAttribute("data-color").split(" ");
      console.log(bgColor);
      console.log(color);
    });
  });

  const music = [
    {
      id: 1,
      image: "https://picsum.photos/seed/music1/800/800",
      artist: "Miguel Rodriguez",
      title: "Lorem ipsum dolor sit amet.",
    },
    {
      id: 2,
      image: "https://picsum.photos/seed/music2/800/800",
      artist: "Ana Lopez",
      title: "Midnight Grooves",
    },
    {
      id: 3,
      image: "https://picsum.photos/seed/music3/800/800",
      artist: "Kai Park",
      title: "Echoes in the Hall",
    },
    {
      id: 4,
      image: "https://picsum.photos/seed/music4/800/800",
      artist: "Lina Ortiz",
      title: "String Theory",
    },
    {
      id: 5,
      image: "https://picsum.photos/seed/music5/800/800",
      artist: "R. Patel",
      title: "Neon Nights",
    },
    {
      id: 6,
      image: "https://picsum.photos/seed/music6/800/800",
      artist: "The Wilds",
      title: "Stagelight",
    },
    {
      id: 7,
      image: "https://picsum.photos/seed/music7/800/800",
      artist: "Maya Chen",
      title: "Under the Lamp",
    },
    {
      id: 8,
      image: "https://picsum.photos/seed/music8/800/800",
      artist: "Jon Reyes",
      title: "Bassline Ritual",
    },
    {
      id: 9,
      image: "https://picsum.photos/seed/music9/800/800",
      artist: "S. Novak",
      title: "Tape Memories",
    },
    {
      id: 10,
      image: "https://picsum.photos/seed/music10/800/800",
      artist: "Eve Laurent",
      title: "Groove Archive",
    },
    {
      id: 11,
      image: "https://picsum.photos/seed/music11/800/800",
      artist: "D. Morrison",
      title: "Open Mic Dreams",
    },
    {
      id: 12,
      image: "https://picsum.photos/seed/music12/800/800",
      artist: "Kora Blaze",
      title: "Afterhours Mix",
    },
    {
      id: 13,
      image: "https://picsum.photos/seed/music13/800/800",
      artist: "Elijah Moore",
      title: "Ivory Reflections",
    },
    {
      id: 14,
      image: "https://picsum.photos/seed/music14/800/800",
      artist: "Nia Brooks",
      title: "Rhythm Anatomy",
    },
    {
      id: 15,
      image: "https://picsum.photos/seed/music15/800/800",
      artist: "Glass Harbor",
      title: "Crowd Control",
    },
    {
      id: 16,
      image: "https://picsum.photos/seed/music16/800/800",
      artist: "Anton Weber",
      title: "Written in Sound",
    },
    {
      id: 17,
      image: "https://picsum.photos/seed/music17/800/800",
      artist: "Northern Static",
      title: "Room to Breathe",
    },
    {
      id: 18,
      image: "https://picsum.photos/seed/music18/800/800",
      artist: "Yara K",
      title: "Pulse Sequence",
    },
    {
      id: 19,
      image: "https://picsum.photos/seed/music19/800/800",
      artist: "Theo Martins",
      title: "Control Room",
    },
    {
      id: 20,
      image: "https://picsum.photos/seed/music20/800/800",
      artist: "Aria Bloom",
      title: "Last Pressing",
    },
  ];

  return (
    <>
      {/* Header */}
      <header data-color="#331919 #e25f4c">
        <nav className="navbar">
          <ul className="menu">
            <li>
              B/D&#174; JAMS <br />
              <span>(s-001) 25</span>
            </li>
            <li>NOTES</li>
          </ul>
        </nav>
      </header>

      {/* Hero */}
      <section className="padding">
        <div className="container">
          <div className="img img-bg"></div>
          <div className="img img-bg1">
            <div className="content">
              <div className="title">
                (S-100) 25 <br /> miguel rodrigez
              </div>
              <div className="hole"></div>
              <div className="social-media ">
                <i className="fa-brands fa-youtube"></i>
                <i className="fa-brands fa-spotify"></i>
                <i className="fa-brands fa-soundcloud"></i>
                <i className="fa-solid fa-compact-disc"></i>
              </div>
            </div>
            <svg viewBox="0 0 100 100">
              <defs>
                <path
                  id="txt"
                  d="M50 45
                       m-35, 0
                       a35, 35 0 0, 1 70, 0
                       a35, 35 0 0, 1 -70, 0
              "
                />
              </defs>
              <text>
                <textPath fontSize="2" href="#txt" fill="white">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* Text content*/}
      <section className="padding">
        <div className="text-content">
          <div className="txt-content text-1">
            <h1>curated by</h1>
          </div>
          <div className="txt-content text-2">
            <h1>miguel rodrigez</h1>
          </div>
        </div>
      </section>

      {/*  */}
      <section className="padding" data-color="#e25f4c #331919">
        <div className="category">
          <h3>TRACK</h3>
          <h3>ARTIST</h3>
        </div>

        <div className="wrapper">
          <div className="lists">
            {music.map((song) => (
              <div className="list" key={song.id}>
                <div className="txt">{song.title}</div>
                <div className="txt">{song.artist}</div>
                <div className="img-container">
                  <img src={song.image} alt={song.title} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*  */}
      <section className="padding" data-color="#e25f4c #331919">
        <div className="text-wrapper">
          <h1>(52 tracks)</h1>
          <h1> 3hrs 12 mins</h1>
          <i className="fa-brands fa-spotify"></i>
          <h1>lisen &#x2197;</h1>
        </div>
      </section>
    </>
  );
};

export default Header;
