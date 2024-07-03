import React from "react";
import img1 from "../../../assets/images/sec4img1.png";
import img2 from "../../../assets/images/sec4img2.png";
import img3 from "../../../assets/images/sec4img3.png";
import Image from "next/image";
import CustomButton from "@/shared/customButton";
const HomeSection4 = () => {
  return (
    <div className="home-fourth-container container flex-col align-center ">
      <div className="c1 blue lora">How the Report Works</div>
      <div className="c2 flex-col align-center">
        <div className="c21 flex">
          <div className="w-55">
            <Image src={img1} alt="img1" />
          </div>
          <div className="w-45 grad flex-col justify-center">
            <div className="lora" style={{ fontSize: "large" }}>
              1. Complete the short assessment
            </div>
            <div className="mon" style={{ fontSize: "small" }}>
              The assessment will take you 10 minutes to complete and is
              designed to give you a detailed diagnosis of your business.
            </div>
            <div>
              <CustomButton className={"bg-transparent yellow border-yellow"}>
                Take assessment now
              </CustomButton>
            </div>
          </div>
        </div>
        <div className="c22">
          <div className="w-55 grad flex-col justify-center">
            <div className="lora" style={{ fontSize: "large" }}>
              2. Get your report
            </div>
            <div className="mon" style={{ fontSize: "small" }}>
              You will receive a grade for each of the six parts of your
              business.
            </div>
            <div>
              {" "}
              <CustomButton className={"bg-transparent yellow border-yellow"}>
                Take assessment now
              </CustomButton>
            </div>
          </div>
          <div className="w-45">
            <Image src={img2} alt="img1" />
          </div>
        </div>
        <div className="c23">
          <div className="w-55">
            <Image src={img3} alt="img1" />
          </div>
          <div className="w-45 grad flex-col justify-center">
            <div className="lora" style={{ fontSize: "large" }}>
              3. Optimize your business
            </div>
            <div className="mon" style={{ fontSize: "small" }}>
              In addition to your customized report, you will receive a plan
              with next steps you can immediately take to optimize your business
              for revenue.
            </div>
            <div>
              <CustomButton className={"bg-transparent yellow border-yellow"}>
                Take assessment now
              </CustomButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSection4;
