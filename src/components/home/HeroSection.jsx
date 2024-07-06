import React from "react";
import logo from "../../../assets/svg/logo.svg";
import graph from "../../../assets/svg/sec1Graph.svg";
import Image from "next/image";
import CustomButton from "../../shared/customButton";
import Reveal from "../../shared/Reveal.jsx";
import { useRouter } from "next/router";
const HeorSection = () => {
  const router = useRouter();
  return (
    <section className="hero-section-container container">
      <div className="hero-head-wrapper flex justify-between align-center">
        <div className="hero-head-1-child">
          <Image src={logo} alt="logo" />
        </div>
        <div className="hero-head-2-child">
          <CustomButton className="white border-light-blue-CCE bg-blue-001">
            CONTACT US
          </CustomButton>
        </div>
      </div>
      <div className="hero-main-wrapper flex justify-between align-center">
        <div className="hero-main-content">
          <Reveal>
            <h1 className="lora-medium hero-main-content-heading">
              Transform Your Business with Actionable Insights
            </h1>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="montserrat-medium hero-main-content-paragraph">
              Take our comprehensive assessment and receive a detailed business
              report that will guide your growth and success. Get started today!
            </p>
          </Reveal>

          <div className="hero-main-content-button">
            <CustomButton
              onClick={() => router.push("/getstarted")}
              className={"bg-blue-001 white"}
            >
              TAKE ASSESSMENT NOW
            </CustomButton>
          </div>
        </div>
        <div className="hero-main-graph">
          <Image src={graph} alt="graph" />
        </div>
      </div>
    </section>
  );
};

export default HeorSection;
