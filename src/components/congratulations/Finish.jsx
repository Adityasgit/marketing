"use client";
import Score from "@/components/assessment/Score";
import Image from "next/image";
import React, { useContext, useEffect, useState } from "react";
import logo from "../../../assets/svg/logo-white.svg";
import CustomButton from "@/shared/customButton";
import { useRouter } from "next/router";
import { QuestionContext } from "@/utils/QustionContext";
import IOSSwitch from "@/shared/iosSwitch";
import { useCookies } from "react-cookie";
import { UserContext } from "@/utils/UserContext";
import { RouterContext } from "@/utils/RouterContext";

const Index = ({ coach }) => {
  const [mode, setMode] = useState(false);
  const handleOnChange = () => {
    setMode((p) => !p);
  };

  const { push } = useRouter();
  const { setRouter } = useContext(RouterContext);
  const { fetchReport, removeAssessment } = useContext(QuestionContext);
  const { getUser, deleteUser } = useContext(UserContext);
  const [cookies] = useCookies("user");

  const handleStartOver = async () => {
    const link = await fetchReport(coach);
    if (mode) {
      printPDF(link);
    } else {
      downloadPDF(link);
    }
    removeAssessment();
    deleteUser();
    push("/");
  };

  useEffect(() => {
    if (!getUser.uuid) {
      setRouter("getstarted");
    }
  }, []);

  function downloadPDF(pdfLink) {
    const link = document.createElement("a");
    link.href = pdfLink;
    link.setAttribute(
      "download",
      `${cookies["user"].firstName || "CustomReport"}.pdf`
    );
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
  }

  function printPDF(pdfLink) {
    const link = document.createElement("a");
    link.href = pdfLink;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
  }

  return (
    <div className="congratulations-container flex-col align-center">
      <div className="logo-container pointer" onClick={() => push("/")}>
        <Image src={logo} className="logo-image" alt="logo" />
      </div>
      <div className="congratulations-main-wrapper flex justify-center relative w-full h-full">
        <div className="congratulations-main-container flex-col align-center w-40">
          <h3 className="lora-medium yellow-C09">
            Your custom report is ready!
          </h3>
          <p className="generalSans-regular">
            Click below to download your report and find out how to optimize
            your business, available in both digital and print-friendly
            versions.
          </p>
          <div className="button-container flex-col w-full">
            <div className="switch-container generalSans-medium flex justify-center gap-4">
              <div className="switch-label">Download</div>
              <IOSSwitch checked={mode} onChange={handleOnChange} />
              <div className="switch-label">Print</div>
            </div>
            <div className="w-full">
              <CustomButton
                onClick={handleStartOver}
                className={`custom-button ${
                  mode ? "bg-yellow-C09 white" : "bg-white blue-001"
                }`}
              >
                {!mode ? "DOWNLOAD" : "PRINT"} THE REPORT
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
