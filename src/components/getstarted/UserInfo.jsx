import Image from "next/image";
import React, { useContext, useEffect, useState } from "react";
import logo from "../../../assets/svg/logo-white.svg";
import CustomButton from "@/shared/customButton";
import UserInfoForm from "./UserInfoForm";
import BusinessInfoForm from "./BusinessInfoForm";
import { useRouter } from "next/router";
import { UserContext } from "@/utils/UserContext";
import { QuestionContext } from "@/utils/QustionContext";

function validateEmail(email) {
  const pattern =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)*[a-zA-Z]{2,}))$/;
  return pattern.test(email);
}
function validatePhoneNumber(phoneNumber) {
  const pattern = /^\d{10}$/;
  return pattern.test(phoneNumber);
}

const GetStarted = () => {
  const router = useRouter();
  const { getUser, saveUser } = useContext(UserContext);
  const { getAssessment } = useContext(QuestionContext);

  useEffect(() => {
    if (getAssessment().onGoing) {
      router.push("/continue");
    }
    if (getUser.uuid) {
      router.push("/continue");
    }
  }, []);

  const [showBusiness, setShowBusiness] = useState(true);
  const handleNext = () => {
    if (
      getUser?.lastName?.length > 2 &&
      getUser?.firstName?.length > 2 &&
      validateEmail(getUser?.emailAddress) &&
      validatePhoneNumber(getUser.mobileNumber)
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
              onClick={() => router.push("/getstarted")}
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
