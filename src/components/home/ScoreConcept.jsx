"use client";
import React, { useEffect, useState } from "react";
import CustomButton from "@/shared/customButton";
import Image from "next/image";
import stick1 from "../../../assets/svg/stick1.svg";
import stick2 from "../../../assets/svg/stick2.svg";
import stick3 from "../../../assets/svg/stick3.svg";
import stick4 from "../../../assets/svg/stick4.svg";
import stick5 from "../../../assets/svg/stick5.svg";
import Reveal from "@/shared/Reveal";
import leftarr from "../../../assets/svg/left-arrow.svg";
import rightarr from "../../../assets/svg/right-arrow.svg";
import mobileStick from "../../../assets/svg/mobileStick.svg";
import { useRouter } from "next/router";
const p =
  "M602.84 0.019989C635.97 0.979989 666.64 5.64998 696.68 14.73C725.72 23.51 753.52 35.12 780.28 49.29C802.68 61.15 824.27 74.35 845.43 88.31C867.21 102.69 887.91 118.51 908.73 134.19C916.98 140.4 924.9 147.11 932.59 154C939.02 159.77 939.25 167.43 933.88 173.23C928.84 178.67 920.42 178.88 914.29 173.84C885.37 150.08 855.73 127.3 824.35 106.81C798.51 89.93 771.85 74.49 743.85 61.49C716.59 48.83 688.24 39.28 658.78 33.22C646.21 30.64 633.49 29.08 620.66 28.13C609.04 27.27 597.4 27.01 585.87 27.77C562.46 29.33 539.38 33.25 516.76 39.75C495.49 45.87 474.86 53.6 454.63 62.6C420.16 77.93 386.63 95.17 352.7 111.61C322.17 126.41 291.53 141.01 260.03 153.75C218.24 170.65 175.27 183.51 131.05 192.14C112.71 195.72 94.1601 198.15 75.5401 199.92C55.3001 201.84 35.03 203.18 14.68 202.82C6.00004 202.66 0.0200498 197.29 4.97662e-05 189.34C-0.0199502 181.37 5.99005 176.01 14.75 175.78C38.3 175.18 61.8 174.16 85.24 171.4C143.54 164.55 199.49 149.02 253.67 126.81C274.68 118.2 295.52 109.16 315.83 98.95C341.49 86.05 367.23 73.33 393 60.67C410.82 51.92 428.61 43.08 447.01 35.63C478.62 22.84 510.71 11.36 544.45 5.44C555.59 3.48 566.87 2.25998 578.16 1.13998C587 0.259984 595.9 1.49 602.82 0L602.84 0.019989Z";

const ScoreConcept = () => {
  const router = useRouter();
  const [linePosition, setLinePosition] = useState(0);
  const [hoveredStick, setHoveredStick] = useState(1);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const svg = document.getElementById("interactive-svg");
      const svgRect = svg.getBoundingClientRect();
      const mouseX = event.clientX - svgRect.left + 110;
      if (mouseX >= 0) {
        setLinePosition(mouseX);
      }
    };

    const cont = document.getElementById("score-main-id");
    cont.addEventListener("mousemove", handleMouseMove);
    cont.addEventListener("mouseleave", () => {
      setHoveredStick(1);
      setLinePosition(0);
    });

    return () => {
      cont.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handleMouseEnter = (stickNumber) => {
    setHoveredStick(stickNumber);
  };

  const handleMouseLeave = () => {
    setHoveredStick(null);
  };

  return (
    <div className="score-concept-container container">
      <div className="score-head">
        <Reveal>
          <h2 className="score-head-heading">
            Mastering Success: The SCORE Concept
          </h2>
        </Reveal>

        <div className="score-head-button">
          <CustomButton
            onClick={() => router.push("/assessment")}
            className={"bg-transparent border-blue-001 blue-001"}
          >
            TAKE ASSESSMENT NOW
          </CustomButton>
        </div>
      </div>
      <Reveal delay={0.3}>
        <div className="score-main-wrapper" id="score-main-id">
          <div className="score-main">
            <div className="score-main-graph">
              <div className="svg-container">
                <svg
                  id="interactive-svg"
                  width="938"
                  height="203"
                  viewBox="0 0 938 203"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <clipPath id="clip-path">
                      <path d={p} />
                    </clipPath>
                  </defs>

                  {/* Render the path */}
                  <path d={p} fill="#CCE5FF" />

                  {/* Orange line animation */}
                  <line
                    x1={linePosition}
                    y1="-700"
                    x2={linePosition}
                    y2="300"
                    stroke="#001A32"
                    strokeWidth={`16rem`} // Adjust the line width based on 1/5th of the SVG width
                    clipPath="url(#clip-path)"
                  />
                </svg>
              </div>
            </div>
            <div className="score-main-sticks montserrat-medium flex">
              <div
                className="co1"
                onMouseEnter={() => handleMouseEnter(1)}
                onMouseLeave={handleMouseLeave}
              >
                <Image src={stick1} alt="stick" />
                <div className={`co11`} id="hovershowdiv">
                  <div>01</div>
                  <div>STRATEGY</div>
                  <div
                    className={`absolute ${
                      hoveredStick === 1 ? "enter-ani" : "exit-ani"
                    }`}
                  >
                    Guide your strategy with a clear mission, unique value
                    proposition, SWOT analysis
                  </div>
                </div>
              </div>
              <div
                className="co2"
                onMouseEnter={() => handleMouseEnter(2)}
                onMouseLeave={handleMouseLeave}
              >
                <Image src={stick2} alt="stick" />
                <div className={`co21`}>
                  <div>02</div>
                  <div>CULTURE</div>
                  <div
                    className={`absolute ${
                      hoveredStick === 2 ? "enter-ani" : "exit-ani"
                    }`}
                  >
                    Guide your strategy with a clear mission, unique value
                    proposition, SWOT analysis
                  </div>
                </div>
              </div>
              <div
                className="co3"
                onMouseEnter={() => handleMouseEnter(3)}
                onMouseLeave={handleMouseLeave}
              >
                <Image src={stick3} alt="stick" />
                <div className={`co31`}>
                  <div>03</div>
                  <div>OPERATIONS</div>
                  <div
                    className={`absolute ${
                      hoveredStick === 3 ? "enter-ani" : "exit-ani"
                    }`}
                  >
                    Guide your strategy with a clear mission, unique value
                    proposition, SWOT analysis
                  </div>
                </div>
              </div>
              <div
                className="co4"
                onMouseEnter={() => handleMouseEnter(4)}
                onMouseLeave={handleMouseLeave}
              >
                <Image src={stick4} alt="stick" />
                <div className={`co41 `}>
                  <div>04</div>
                  <div>REVENUE</div>
                  <div
                    className={`absolute ${
                      hoveredStick === 4 ? "enter-ani" : "exit-ani"
                    }`}
                  >
                    Guide your strategy with a clear mission, unique value
                    proposition, SWOT analysis
                  </div>
                </div>
              </div>
              <div
                className="co5"
                onMouseEnter={() => handleMouseEnter(5)}
                onMouseLeave={handleMouseLeave}
              >
                <Image src={stick5} alt="stick" />
                <div className={`co51`}>
                  <div>05</div>
                  <div>EXECUTION</div>
                  <div
                    className={`absolute  ${
                      hoveredStick === 5 ? "enter-ani" : "exit-ani"
                    }`}
                  >
                    Guide your strategy with a clear mission, unique value
                    proposition, SWOT analysis
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

const ScoreConceptCarousel = () => {
  const router = useRouter();
  const [linePosition, setLinePosition] = useState(0);
  const [pos, setPos] = useState(1);
  const scoreData = {
    1: [
      "01",
      "STRATEGY",
      "Guide your strategy with a clear mission, unique value proposition, SWOT analysis",
    ],
    2: [
      "02",
      "CULTURE",
      "Guide your strategy with a clear mission, unique value proposition, SWOT analysis",
    ],
    3: [
      "03",
      "OPERATIONS",
      "Guide your strategy with a clear mission, unique value proposition, SWOT analysis",
    ],
    4: [
      "04",
      "REVENUE",
      "Guide your strategy with a clear mission, unique value proposition, SWOT analysis",
    ],
    5: [
      "05",
      "EXECUTION",
      "Guide your strategy with a clear mission, unique value proposition, SWOT analysis",
    ],
  };
  const svgWidth = 938 + 100; // Width of the SVG
  const lineStep = svgWidth / Object.keys(scoreData).length; // Distance to move the line for each step

  const handleLeftClick = () => {
    if (pos === 1) {
      return;
    }
    const newPos = pos > 1 ? pos - 1 : Object.keys(scoreData).length;
    setPos(newPos);
    setLinePosition((prev) => Math.max(prev - lineStep, 0));
  };

  const handleRightClick = () => {
    if (pos === 5) {
      return;
    }
    const newPos = pos < Object.keys(scoreData).length ? pos + 1 : 1;
    setPos(newPos);
    setLinePosition((prev) => Math.min(prev + lineStep, svgWidth));
  };

  return (
    <div className="score-carousel-container container">
      <div className="score-head">
        <Reveal>
          <h2 className="score-head-heading">
            Mastering Success: The SCORE Concept
          </h2>
        </Reveal>
        <div className="score-head-button">
          <CustomButton
            onClick={() => router.push("/assessment")}
            className={"bg-transparent border-blue-001 blue-001"}
          >
            TAKE ASSESSMENT NOW
          </CustomButton>
        </div>
      </div>
      <Reveal delay={0.3}>
        <div className="score-main-wrapper" id="score-main-id">
          <div className="score-main relative">
            <div className="score-main-graph">
              <div className="svg-container">
                <svg
                  id="interactive-svg"
                  width="100%"
                  height="203"
                  viewBox="0 0 938 203"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <clipPath id="clip-path">
                      <path d={p} />
                    </clipPath>
                  </defs>
                  <path d={p} fill="#CCE5FF" />
                  <line
                    x1={linePosition}
                    y1="-700"
                    x2={linePosition}
                    y2="300"
                    stroke="#001A32"
                    strokeWidth={`14rem`}
                    clipPath="url(#clip-path)"
                  />
                </svg>
              </div>
            </div>
            <div className="score-main-sticks montserrat-medium flex relative">
              <div className="co1">
                <Image src={mobileStick} alt="stick" />
                <div className={`co11`} id="hovershowdiv">
                  <div>{scoreData[pos][0]}</div>
                  <div className="montserrat-bold">{scoreData[pos][1]}</div>
                  <div className={`absolute`}>{scoreData[pos][2]}</div>
                </div>
              </div>
              <div className="carousel-buttons absolute flex">
                <div onClick={handleLeftClick}>
                  <Image src={leftarr} alt="left" />
                </div>
                <div onClick={handleRightClick}>
                  <Image src={rightarr} alt="right" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default ScoreConceptCarousel;

export { ScoreConcept, ScoreConceptCarousel };
