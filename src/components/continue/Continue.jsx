import CustomButton from "@/shared/customButton"; // Adjust the import path as per your project structure
import { QuestionContext } from "@/utils/QustionContext";
import Image from "next/image";
import { useRouter } from "next/router"; // Import the useRouter hook from Next.js
import React, { useContext, useEffect } from "react";
import logo from "../../../assets/svg/logo-white.svg";
import { UserContext } from "@/utils/UserContext";
import { RouterContext } from "@/utils/RouterContext";
const Index = () => {
  const { push } = useRouter(); // Initialize the router hook
  const { getAssessment, setAssessment, removeAssessment } =
    useContext(QuestionContext);
  const { deleteUser, getUser } = useContext(UserContext);
  const { setRouter } = useContext(RouterContext);
  useEffect(() => {
    if (!getUser.uuid) {
      setRouter("/getstarted");
    }
  }, []);
  // Function to handle continuing the assessment
  const handleContinue = () => {
    setAssessment({ ...getAssessment(), onGoing: false });

    if (!getUser.uuid) {
      handleStartOver();
      return;
    }
    setRouter("assessment");
  };

  // Function to handle starting over the assessment
  const handleStartOver = () => {
    removeAssessment();
    deleteUser();
    setRouter("getstarted"); // Redirect to assessment page
  };

  return (
    <div className="continue-container container relative flex-col bg-blue-001">
      <div
        className="absolute pointer"
        style={{ top: "2rem", height: "6rem", width: "10rem" }}
        onClick={() => push("/")}
      >
        <Image
          src={logo}
          style={{ width: "100%", height: "100%" }}
          alt="logo"
        ></Image>
      </div>
      <div className="continue-wrapper flex-col  rounded-md">
        <h3 className="lora-medium">Hey there!</h3>
        <p className="generalSans-regular">
          Looks like you have an unfinished assessment saved.{" "}
          <span>Would you like to pick up where you left off?</span>
        </p>
        <div className="flex-col buttons">
          <div>
            <CustomButton
              onClick={handleContinue} // Call the handleContinue function
              className="bg-blue-001 w-60 rounded-lg white"
            >
              ABSOLUTELY
            </CustomButton>
          </div>
          <div>
            <CustomButton
              onClick={handleStartOver} // Call the handleStartOver function
              className="bg-transparent border-transparent"
            >
              I’ll start over
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
