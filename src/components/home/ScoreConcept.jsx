import React from "react";
import CustomButton from "@/shared/customButton";
import graph from "../../../assets/svg/graph-visual.svg";
import Image from "next/image";
import stick1 from "../../../assets/svg/stick1.svg";
import stick2 from "../../../assets/svg/stick2.svg";
import stick3 from "../../../assets/svg/stick3.svg";
import stick4 from "../../../assets/svg/stick4.svg";
import stick5 from "../../../assets/svg/stick5.svg";
const ScoreConcept = () => {
  return (
    <div className="score-concept-container container">
      <div className="score-head">
        <h2 className="score-head-heading">
          Mastering Success: The SCORE Concept
        </h2>
        <div className="score-head-button">
          <CustomButton className={"bg-transparent border-blue-001 blue-001"}>
            TAKE ASSESSMENT NOW
          </CustomButton>
        </div>
      </div>
      <div className="score-main-wrapper">
        <div className="score-main">
          <div className="score-main-graph">
            <Image src={graph} alt="graph" />
          </div>
          <div className="score-main-sticks montserrat-medium flex">
            <div className="co1">
              <Image src={stick1} alt="stick" />
              <div className="co11">
                <div>01</div>
                <div>STRATEGY</div>
              </div>
            </div>
            <div className="co2">
              <Image src={stick2} alt="stick" />
              <div className="co21">
                <div>02</div>
                <div>CULTURE</div>
              </div>
            </div>
            <div className="co3">
              <Image src={stick3} alt="stick" />
              <div className="co31">
                <div>03</div>
                <div>OPERATIONS</div>
              </div>
            </div>
            <div className="co4">
              <Image src={stick4} alt="stick" />
              <div className="co41">
                <div>04</div>
                <div>REVENUE</div>
              </div>
            </div>
            <div className="co5">
              <Image src={stick5} alt="stick" />
              <div className="co51">
                <div>05</div>
                <div>EXECUTION</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoreConcept;
