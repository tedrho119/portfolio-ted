import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Center.css';
import challenzLogo from './assets/challenz.png';

function Center() {
    const languages = ["Typescript", "Javascript", "PostgreSQL", "React / React Native", "Tailwindcss", "GSAP", "Node.js", "AWS", "Flask", "Python", "Selenium", ".Net", "C#"];

    const bracketRef = useRef(null);
    const languagesContainerRef = useRef(null);
    const squareRef = useRef(null);
    const workContainerRef = useRef(null);

    useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
        // Create separate triggers for each element
        ScrollTrigger.create({
        trigger: languagesContainerRef.current,
        start: "top center", 
        end: "bottom center",
        pin: bracketRef.current,
        pinSpacing: false,
        //markers: true,
        });

        ScrollTrigger.create({
        trigger: languagesContainerRef.current,
        start: "top center",
        end: "bottom center", 
        pin: squareRef.current,
        pinSpacing: false,
        // markers: true, 
        });

    gsap.to(workContainerRef.current, {
        scrollTrigger: {
          trigger: workContainerRef.current,
          start: "top 70%",
          toggleActions: "play none none none", 
          markers: true,
        },
        onStart: () => {
          const box = workContainerRef.current.querySelector('.box');
          if (box) {
            box.classList.add('auto-hover');
          }
        }
      });

      gsap.to(workContainerRef.current, {
        scrollTrigger: {
          trigger: workContainerRef.current,
          start: "top 10%",
          toggleActions: "play none none none", 
          markers: true,
        },
        onStart: () => {
          const box = workContainerRef.current.querySelector('.box-2');
          if (box) {
            box.classList.add('auto-hover');
          }
        }
      });
      
    }, []);

  return (
    <div className="center-page"> {/* this will be the whole section up to history */}
      <div className="languages-section"> {/* this will contain pretty much all things */}

        <div className="square-container" ref={squareRef}>
            <div className="white-square"></div>
        </div>

        <div className="languages-container" ref={languagesContainerRef}> {/* this will contain only list of languages text */}
          <ul className="languages-list">
            {languages.map((language, index) => (
              <li key={index} className="language-item">
                {language}
                {index === 0 && (
                  <div className="bracket-container" ref={bracketRef}>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="100%" 
                      viewBox="0 0 637 15"
                      fill="none" 
                      className="flip-el_svg"
                    >
                      <path d="M636.051 8.44922V8.44922C636.051 4.33589 632.716 1.00138 628.603 1.00138L8.085 1.00144C4.17247 1.00144 1.00071 4.17318 1.00071 8.08571V8.08571" stroke="white" strokeWidth="0.5"></path>
                    </svg>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="100%" 
                      viewBox="0 0 637 9" 
                      fill="none" 
                      className="flip-el_svg is-bot"
                    >
                      <path d="M1 0.449219V0.449219C1 4.56255 4.33451 7.89706 8.44785 7.89706L628.966 7.89706C632.878 7.89706 636.05 4.72532 636.05 0.812788V0.812788" stroke="white" strokeWidth="0.5" vectorEffect="non-scaling-stroke"></path>
                    </svg>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="work-container" ref={workContainerRef}>
          {/* First box */}
          <div className="box">
            <span>
              <img src={challenzLogo} alt="Challenz Logo" className="company-logo" />
            </span>
            <div className="content">
              <div className="role-title">Fullstack Developer Intern</div>
              <div className="description">
                <p>• Created app using React Native Typescript, Node.js with data management using Supabase</p>
                <p>• Deployed Android and IOS, conducting testdrive to ensure optimal performance</p>
              </div>
            </div>
          </div>

          {/* Second box - Add this */}
          <div className="box-2">
            <div className="hexagon-shape"></div>
            <div className="content-2">
              <h3>Creative Developer</h3>
              <div className="skills-list">
                <span>UI/UX Design</span>
                <span>Animation</span>
                <span>Prototyping</span>
                <span>3D Modeling</span>
              </div>
              <p>Bringing ideas to life through interactive experiences and visual storytelling</p>
            </div>
          </div>
        </div>

        

      </div>
    </div>
  );
}

export default Center;