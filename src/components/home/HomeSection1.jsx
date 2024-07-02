import React from "react";
import logo from "../../../assets/svg/logo.svg";
import graph from "../../../assets/svg/sec1Graph.svg";
import Image from "next/image";
import CustomButton from "../../shared/customButton";
const HomeSection1 = () => {
  return (
    <div className="home-first-container container">
      <div className="c1 flex justify-between align-center">
        <div className="c11">
          <Image src={logo} alt="logo" />
        </div>
        <div className="c12">
          <CustomButton className="white border-light-blue bg-blue">
            CONTACT US
          </CustomButton>
        </div>
      </div>
      <div className="c2 flex justify-between align-center">
        <div className="c21">
          <div className="lora c211">
            Transform Your Business with Actionable Insights
          </div>
          <div className="mon c212">
            Take our comprehensive assessment and receive a detailed business
            report that will guide your growth and success. Get started today!
          </div>
          <div className="c213">
            <CustomButton className={"bg-blue white"}>
              TAKE ASSESSMENT NOW
            </CustomButton>
          </div>
        </div>
        <div className="c22">
          <Image src={graph} alt="graph" />
        </div>
      </div>
    </div>
  );
};

export default HomeSection1;
