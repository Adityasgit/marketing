import Score from "@/components/assessment/Score";
import Image from "next/image";
import React, { useContext } from "react";
import logo from "../../../assets/svg/logo-white.svg";
import CustomButton from "@/shared/customButton";
import { useRouter } from "next/router";
import { QuestionContext } from "@/utils/QustionContext";

const Index = () => {
  const router = useRouter(); // Initialize the router hook
  const { getAssessment, setAssessment, removeAssessment } =
    useContext(QuestionContext);
  // Function to handle starting over the assessment
  const handleStartOver = () => {
    setAssessment({
      ...getAssessment(),
      onGoing: false,
      progress: 0,
    });
    removeAssessment();
    router.push("/assessment"); // Redirect to assessment page
  };
  return (
    <div className="assessment-container flex-col align-center bg-blue-001 ">
      <div style={{ padding: "2rem" }}>
        <Image src={logo} alt="logo" />
      </div>
      <div className="assessment-main-wrapper flex justify-center relative w-full h-full">
        <div className="assessment-main-container flex-col align-center w-40">
          <h3
            className="lora-medium yellow-C09"
            style={{ margin: "1rem", fontSize: "2rem" }}
          >
            Congratulation!
          </h3>
          <p className="generalSans-regular">
            You&#39;ve finished the Your Business Score Assessment powered by
            XYZ.Click below to save your assessment and get your results.
          </p>
          <div
            style={{ gap: "1rem", margin: "2rem 0" }}
            className="flex-col w-full"
          >
            <div>
              <CustomButton
                onClick={() => router.push("/congratulations/finish")}
                className="bg-yellow-C09 w-40 rounded-lg white"
              >
                FINISH
              </CustomButton>
            </div>
            <div>
              <CustomButton
                onClick={handleStartOver}
                className="bg-transparent white border-transparent"
              >
                I’ll start over
              </CustomButton>
            </div>
          </div>
        </div>
        <Score width={`${100}%`} bgColor="#C09B30" />
      </div>
    </div>
  );
};

export default Index;
