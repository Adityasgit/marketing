import React from "react";
import vid from "../../../assets/videos/video.mp4";
import img1 from "../../../assets/svg/bScore.svg";
import Image from "next/image";
import harshit from "../../../assets/images/harshit.png";
import prateek from "../../../assets/images/prateek.png";
import zomato from "../../../assets/svg/zomato.svg";
const HomeSection5 = () => {
  return (
    <div className="home-fifth-container container">
      <div className="c1 lora">
        Our clients are ambitious, forward thinking,
        <div> and want to create change for good.</div>
      </div>
      <div className="c2">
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
          <div className="c212 w-60 h-full align-center flex-col rounded-sm bg-light-yellow">
            <div className="w-75">
              <Image
                style={{ objectFit: "contain", width: "100%" }}
                src={img1}
                alt="score"
              />
            </div>
            <div className="lora c2122">
              Transform Your Business with Actionable Insights
            </div>
          </div>
        </div>
        <div className="c22 flex rounded">
          <div className="c221 flex-col justify-center align-center bg-blue rounded-sm w-30 h-full white lora">
            <div className="c2211">97%</div>
            <div className="c2212">Growth in Companies that took assement</div>
          </div>
          <div className="c222 flex justify-between rounded-sm bg-light-grey w-70 h-full">
            <div className="c2221 w-50 rounded-sm">
              <Image
                src={harshit}
                style={{ width: "100%", height: "100%" }}
                alt="harshit"
              />
            </div>
            <div className="c2222 w-50 flex-col">
              <div className="c22221">
                <Image src={zomato} alt="zomanto" />
              </div>
              <div className="c22222 mon blue">
                I&apos;ve been moving my business to the next level ever since
                I&apos;ve been attending the Business Growth Mastermind sessions
                and I am almost at the verge of completing my business model by
                the end of this month.
              </div>
              <div className="c22223 blue">
                <div className="lora" style={{ fontSize: "1.5rem" }}>
                  Harshit Gala
                </div>
                <div
                  className="mon"
                  style={{ fontSize: "0.8rem", letterSpacing: "0.2px" }}
                >
                  BRAND DESIGN
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="c23 flex bg-light-grey rounded-sm w-full">
          <div className="w-30 h-full c231 rounded-sm">
            <Image
              src={prateek}
              className="rounded-sm"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              alt="prateek"
            />
          </div>
          <div className="w-70 rounded-sm flex-col c232 bg-light-blue">
            <div className="c2321">
              <Image src={zomato} alt="zomanto" />
            </div>
            <div className="c2322 mon blue">
              I&apos;ve been moving my business to the next level ever since
              I&apos;ve been attending the Business Growth Mastermind sessions
              and I am almost at the verge of completing my business model by
              the end of this month.
            </div>
            <div className="c2323 blue">
              <div className="lora" style={{ fontSize: "1.5rem" }}>
                Prateek Kumar
              </div>
              <div
                className="mon"
                style={{ fontSize: "0.8rem", letterSpacing: "0.2px" }}
              >
                EVENT MANAGER
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSection5;
