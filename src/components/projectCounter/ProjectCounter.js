import React, {useEffect, useRef, useState} from "react";
import "./ProjectCounter.css";

const ProjectCounter = ({total = 30}) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const currentElement = counterRef.current;

    const observer = new IntersectionObserver(
      entries => {
        const [entry] = entries;

        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      {
        threshold: 0.4
      }
    );

    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return undefined;

    const duration = 1600;
    const intervalTime = 40;
    const totalSteps = duration / intervalTime;
    const increment = total / totalSteps;

    let currentCount = 0;

    const timer = setInterval(() => {
      currentCount += increment;

      if (currentCount >= total) {
        setCount(total);
        clearInterval(timer);
      } else {
        setCount(Math.floor(currentCount));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [hasAnimated, total]);

  return (
    <div className="project-counter-container" ref={counterRef}>
      <div className="project-counter-glow" />

      <div className="project-counter-content">
        <span className="project-counter-number">{count}+</span>

        <div className="project-counter-text">
          <h3>Projects Completed</h3>
          <p>Here are some of the projects I have worked on.</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectCounter;
