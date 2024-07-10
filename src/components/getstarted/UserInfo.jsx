import Image from "next/image";
import React, { useContext, useState } from "react";
import logo from "../../../assets/svg/logo-white.svg";
import CustomButton from "@/shared/customButton";
import UserInfoForm from "./UserInfoForm";
import BusinessInfoForm from "./BusinessInfoForm";
import { useRouter } from "next/router";
import { UserContext } from "@/utils/UserContext";
const GetStarted = () => {
  const router = useRouter();
  const { getUser, saveUser } = useContext(UserContext);
  const [showBusiness, setShowBusiness] = useState(true);
  const handleNext = () => {
    // todo - validation
    console.log(getUser);
    if (
      getUser.lastName &&
      getUser.firstName &&
      getUser.emailAddress &&
      getUser.mobileNumber
    ) {
      setShowBusiness(false);
    } else {
      return;
    }
  };
  const handleSave = async () => {
    if (
      getUser.industry &&
      getUser.jobTitle &&
      getUser.annualRevenue &&
      getUser.employeeCount &&
      getUser.selfDescription
    ) {
      await saveUser(getUser);
      router.push("/assessment");
    }
  };
  return (
    <div className="getstarted-container bg-blue-001 flex justify-center align-center">
      <div className="getstarted-main white flex-col align-center w-40">
        <div>
          <Image src={logo} alt="logo" style={{ marginTop: "1rem" }} />
        </div>
        <div className="getstarted-head">
          {showBusiness ? (
            <p>
              Hey there! Let&#39;s get a little info about you so we know where
              to send your report.
            </p>
          ) : (
            <p>Before you start the assessment:</p>
          )}
        </div>
        <div
          className="getstarted-main-form"
          style={{ overflow: "auto", width: "100%" }}
        >
          {showBusiness ? <UserInfoForm /> : <BusinessInfoForm />}
        </div>
        <div className="getstarted-foot flex w-50" style={{ margin: "1rem" }}>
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
              onClick={() => {
                if (showBusiness) {
                  handleNext();
                } else {
                  handleSave();
                }
              }}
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
