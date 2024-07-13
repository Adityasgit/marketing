import React from "react";
import img1 from "../../../assets/images/sec4img1.png";
import img2 from "../../../assets/images/sec4img2.png";
import img3 from "../../../assets/images/sec4img3.png";
import Image from "next/image";
import CustomButton from "@/shared/customButton";
import Reveal from "@/shared/Reveal";
import { useRouter } from "next/router";
const ReportWorks = () => {
  const router = useRouter();
  return (
    <div className="report-works-container">
      <div className="container  flex-col align-center ">
        <Reveal>
          <div className="report-head blue-001 lora">How the Report Works</div>
        </Reveal>
        <div className="report-main flex-col align-center">
          <div className="c21 flex">
            <Reveal delay={"0.3"} className="w-55">
              <Image src={img1} alt="img1" />
            </Reveal>

            <Reveal delay={"0.4"} className="w-45 grad flex-col justify-center">
              <h3 className="lora" style={{ fontSize: "1.25rem" }}>
                1. Complete the short assessment
              </h3>
              <p className="montserrat-medium" style={{ fontSize: "1rem" }}>
                The assessment will take you 10 minutes to complete and is
                designed to give you a detailed diagnosis of your business.
              </p>
              <div>
                <CustomButton
                  onClick={() => router.push("/assessment")}
                  className={"bg-transparent yellow-C09 border-yellow-C09"}
                >
                  TAKE ASSESSMENT NOW
                </CustomButton>
              </div>
            </Reveal>
          </div>
          <div className="c22 flex">
            <Reveal delay={0.4} className="w-55 grad flex-col justify-center">
              <h3 className="lora" style={{ fontSize: "large" }}>
                2. Get your report
              </h3>
              <p className="montserrat-medium" style={{ fontSize: "small" }}>
                You will receive a grade for each of the six parts of your
                business.
              </p>
              <div>
                {" "}
                <CustomButton
                  onClick={() => router.push("/assessment")}
                  className={"bg-transparent yellow-C09 border-yellow-C09"}
                >
                  TAKE ASSESSMENT NOW
                </CustomButton>
              </div>
            </Reveal>
            <Reveal delay={0.3} className="w-45">
              <Image src={img2} alt="img1" />
            </Reveal>
          </div>
          <div className="c23 flex">
            <Reveal delay={0.3} className="w-55">
              <Image src={img3} alt="img1" />
            </Reveal>
            <Reveal delay={0.4} className="w-45 grad flex-col justify-center">
              <h3 className="lora" style={{ fontSize: "large" }}>
                3. Optimize your business
              </h3>
              <p className="montserrat-medium" style={{ fontSize: "small" }}>
                In addition to your customized report, you will receive a plan
                with next steps you can immediately take to optimize your
                business for revenue.
              </p>
              <div>
                <CustomButton
                  onClick={() => router.push("/assessment")}
                  className={"bg-transparent yellow-C09 border-yellow-C09"}
                >
                  TAKE ASSESSMENT NOW
                </CustomButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportWorks;
