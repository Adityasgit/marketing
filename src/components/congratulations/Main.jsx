import Score from "@/components/assessment/Score";
import Image from "next/image";
import React, { useContext, useEffect } from "react";
import logo from "../../../assets/svg/logo-white.svg";
import CustomButton from "@/shared/customButton";
import { useRouter } from "next/router";
import { UserContext } from "@/utils/UserContext";
import { RouterContext } from "@/utils/RouterContext";

const Index = () => {
  const { push } = useRouter(); // Initialize the router hook
  const { setRouter } = useContext(RouterContext);
  const { getUser } = useContext(UserContext);

  useEffect(() => {
    if (!getUser.uuid) {
      setRouter("getstarted");
    }
  }, []);

  return (
    <div className="assessment-container flex-col align-center bg-blue-001 ">
      <div style={{ width: "10rem", height: "6rem" }} onClick={() => push("/")}>
        <Image
          style={{ width: "100%", height: "100%" }}
          src={logo}
          alt="logo"
          className="pointer"
        />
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
            SCORE.Click below to save your assessment and get your results.
          </p>
          <div
            style={{ gap: "1rem", margin: "2rem 0" }}
            className="flex-col w-full"
          >
            <div>
              <CustomButton
                onClick={() => setRouter("congratulations/finish")}
                className="bg-yellow-C09 w-40 rounded-lg white"
              >
                FINISH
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
