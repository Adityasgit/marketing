import React from "react";
import vid from "../../../assets/videos/video.mp4";
import img1 from "../../../assets/svg/bScore.svg";
import Image from "next/image";
import harshit from "../../../assets/images/harshit.png";
import prateek from "../../../assets/images/prateek.png";
import zomato from "../../../assets/svg/zomato.svg";
import Reveal from "@/shared/Reveal";
const Testimonials = () => {
  return (
    <div className="testimonials-container container">
      <Reveal delay={0.3}>
        {" "}
        <h2 className="testimonials-head w-62 lora-medium">
          Our clients are ambitious, forward thinking, 
          <span>and want to create change for good.</span>
        </h2>
      </Reveal>

      <Reveal delay={0.3} className="testimonials-main-wrapper">
        <div className="c21 flex ">
          <div className="c211 w-40 h-full">
            <video
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "8px",
              }}
              autoPlay
              loop
              muted
            >
              <source src={vid} type="video/mp4" />
            </video>
          </div>
          <div className="c212 w-60 align-center justify-center flex-col rounded-sm bg-light-yellow-F7D">
            <div className="w-75">
              <Image
                style={{ objectFit: "contain", width: "100%" }}
                src={img1}
                alt="score"
              />
            </div>
            <h4 className="lora c2122">
              Transform Your Business with Actionable Insights
            </h4>
          </div>
        </div>
        <div className="c22 flex rounded">
          <div className="c221 flex-col justify-center align-center bg-blue-001 rounded-sm w-30 h-full white lora">
            <h2 className="c2211">97%</h2>
            <h2 className="c2212">Growth in Companies that took assement</h2>
          </div>
          <div className="c222 flex justify-between rounded-sm bg-light-grey-F1F w-70 h-full">
            <div className="c2221 w-50 rounded-sm">
              <Image
                src={harshit}
                style={{ width: "100%", height: "100%" }}
                alt="harshit"
              />
            </div>
            <div className="c2222 w-50 flex-col">
              <div className="c22221 zomato">
                <Image src={zomato} alt="zomanto" />
              </div>
              <p className="c22222 montserrat-medium blue-001">
                I&apos;ve been moving my business to the next level ever since
                I&apos;ve been attending the Business Growth Mastermind sessions
                and I am almost at the verge of completing my business model by
                the end of this month.
              </p>
              <div className="c22223 blue-001">
                <div className="lora" style={{ fontSize: "1.875rem" }}>
                  Harshit Gala
                </div>
                <div
                  className="montserrat-medium"
                  style={{ fontSize: "1rem", letterSpacing: "0.2px" }}
                >
                  BRAND DESIGN
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="c23 flex bg-light-grey-F1F rounded-sm w-full">
          <div className="w-30 h-full c231 rounded-sm">
            <Image
              src={prateek}
              className="rounded-sm"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              alt="prateek"
            />
          </div>
          <div className="w-70 rounded-sm flex-col c232 bg-light-blue-CCE">
            <div className="c2321 zomato">
              <Image src={zomato} alt="zomanto" />
            </div>
            <p
              className="c2322 montserrat-medium blue-001"
              style={{ fontSize: "1rem" }}
            >
              Phenom has been instrumental in getting us to the next level from
              our initial phase to the growth phase. Employee satisfaction got
              high. Sales kicked off and we almost doubled our revenues.Phenom
              has been instrumental in getting us to the next level from our
              initial phase to the growth phase. Employee satisfaction got high.
              Sales kicked off and we almost doubled our revenues.
            </p>
            <div className="c2323 blue-001">
              <div className="lora-medium" style={{ fontSize: "1.875rem" }}>
                Prateek Kumar
              </div>
              <div
                className="montserrat-medium"
                style={{ fontSize: "1rem", letterSpacing: "0.2px" }}
              >
                EVENT MANAGER
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default Testimonials;
