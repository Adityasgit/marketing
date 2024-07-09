import Image from "next/image";
import React from "react";
import logo from "../../../assets/svg/logo-white.svg";
import CustomButton from "@/shared/customButton";
import UserInfoForm from "./UserInfoForm";
import { useRouter } from "next/router";
const GetStarted = () => {
  const router = useRouter();
  return (
    <div className="getstarted-container bg-blue-001 flex justify-center align-center">
      <div className="getstarted-main white flex-col align-center w-40">
        <div>
          <Image src={logo} alt="logo" style={{ marginTop: "1rem" }} />
        </div>
        <div className="getstarted-head">
          <p>
            Hey there! Let&#39;s get a little info about you so we know where to
            send your report.
          </p>
        </div>
        <div className="getstarted-main">
          <UserInfoForm />
        </div>
        <div className="getstarted-foot flex w-50">
          <div>
            <CustomButton
              onClick={() => router.push("/continue")}
              className={"bg-transparent border-light-blue-CCE light-blue-CCE"}
            >
              Previous
            </CustomButton>
          </div>
          <div>
            <CustomButton
              onClick={() => router.push("/assessment")}
              className={" bg-light-blue-CCE border-light-blue-CCE"}
            >
              Next
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetStarted;
