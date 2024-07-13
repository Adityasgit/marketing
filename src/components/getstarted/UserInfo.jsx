import Image from "next/image";
import React, { useContext, useEffect, useState } from "react";
import logo from "../../../assets/svg/logo-white.svg";
import CustomButton from "@/shared/customButton";
import UserInfoForm from "./UserInfoForm";
import BusinessInfoForm from "./BusinessInfoForm";
import { useRouter } from "next/router";
import { UserContext } from "@/utils/UserContext";
import { QuestionContext } from "@/utils/QustionContext";
import { RouterContext } from "@/utils/RouterContext";

function validateEmail(email) {
  const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return pattern.test(email);
}
function validatePhoneNumber(phoneNumber) {
  const pattern = /^\d{10}$/;
  return pattern.test(phoneNumber);
}

const GetStarted = () => {
  const { push } = useRouter();
  const { setRouter } = useContext(RouterContext);
  const { getUser, saveUser } = useContext(UserContext);
  const { getAssessment } = useContext(QuestionContext);
  const [error, setError] = useState([]);

  useEffect(() => {
    if (getAssessment().onGoing) {
      setRouter("continue");
    }
    if (getUser.uuid) {
      setRouter("continue");
    }
  }, []);

  const [showBusiness, setShowBusiness] = useState(true);
  const handleNext = () => {
    setError([]);
    if (
      getUser?.lastName?.length > 2 &&
      getUser?.firstName?.length > 2 &&
      validateEmail(getUser?.emailAddress) &&
      validatePhoneNumber(getUser.mobileNumber)
    ) {
      setShowBusiness(false);
    } else {
      if (!validateEmail(getUser?.emailAddress)) {
        setError((p) => ({
          ...p,
          emailAddress: "Email should be valid!",
        }));
      }
      if (!validatePhoneNumber(getUser.mobileNumber)) {
        setError((p) => ({
          ...p,
          mobileNumber: "Mobile Number should be 10-digit!",
        }));
      }

      if (getUser?.lastName?.length <= 2) {
        setError((p) => ({
          ...p,
          name: "Enter Last name correctly!",
        }));
      }
      if (getUser?.firstName?.length <= 2) {
        setError((p) => ({
          ...p,
          name: "Enter First name correctly!",
        }));
      }
      if (getUser?.lastName?.length <= 2 && getUser?.firstName?.length <= 2) {
        setError((p) => ({
          ...p,
          name: "Enter First and Last name correctly!",
        }));
      }
    }
  };
  const handleSave = async () => {
    setError([]);
    if (
      getUser.industry &&
      getUser.jobTitle &&
      getUser.annualRevenue &&
      getUser.employeeCount &&
      getUser.selfDescription
    ) {
      await saveUser(getUser);
      setRouter("assessment");
    } else {
      if (!getUser.annualRevenue) {
        setError((p) => ({ ...p, annualRevenue: "Select to continue" }));
      }
      if (!getUser.employeeCount) {
        setError((p) => ({ ...p, employeeCount: "Select to continue" }));
      }
      if (!getUser.industry) {
        setError((p) => ({ ...p, industry: "Select to continue" }));
      }
    }
  };
  return (
    <div className="getstarted-container bg-blue-001 flex justify-center align-center">
      <div className="getstarted-main white flex-col align-center w-40">
        <div
          className="pointer"
          style={{ width: "10rem", height: "6rem" }}
          onClick={() => push("/")}
        >
          <Image
            src={logo}
            alt="logo"
            style={{ marginTop: "1rem", width: "100%", height: "100%" }}
          />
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
          {showBusiness ? (
            <UserInfoForm error={error} />
          ) : (
            <BusinessInfoForm error={error} />
          )}
        </div>
        <div
          className="getstarted-foot flex w-60"
          style={{
            margin: "1rem",
            textAlign: "center",
            justifyContent: "center",
          }}
        >
          {!showBusiness ? (
            <div>
              <CustomButton
                onClick={() => setShowBusiness(true)}
                style={{ width: "fit-content", minWidth: "8.5rem" }}
                className={
                  "bg-transparent border-light-blue-CCE light-blue-CCE"
                }
              >
                Previous
              </CustomButton>
            </div>
          ) : (
            <></>
          )}
          <div style={{ textAlign: "center" }}>
            <CustomButton
              onClick={() => {
                if (showBusiness) {
                  handleNext();
                } else {
                  handleSave();
                }
              }}
              className={" bg-light-blue-CCE border-light-blue-CCE"}
              style={{ width: "8.5rem", minWidth: "8.5rem" }}
            >
              Next
            </CustomButton>
          </div>
        </div>
        {!showBusiness && (
          <div className="getstarted-footer montserrat-medium">
            {" "}
            <h6>
              By clicking &#34;Next&#34; above,I agree to Business Made
              Simple&#39;s Terms of Service and Privacy Policy.{" "}
            </h6>
            <p>
              We are committed to your privacy. We will occasionally send you
              free content and let you know about our offerings and you can
              unsubscribe at any time. We have never sold data and we never
              will. Your information is safe with us.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GetStarted;
