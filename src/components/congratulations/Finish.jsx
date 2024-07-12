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
import axios from "axios";
const Index = () => {
  const [mode, setMode] = useState(false);
  const handleOnChange = () => {
    setMode((p) => !p);
  };
  const router = useRouter();
  const { fetchReport, removeAssessment } = useContext(QuestionContext);
  const { getUser } = useContext(UserContext);
  const [cookies] = useCookies("user");
  const handleStartOver = async () => {
    const link = await fetchReport();
    if (mode) {
      printPDF(link);
    } else {
      downloadPDF(link);
    }
    removeAssessment();
    router.push("/");
  };

  useEffect(() => {
    if (!getUser.uuid) {
      router.push("/getstarted");
    }
  }, []);

  function downloadPDF(pdfLink) {
    // axios
    //   .get(pdfLink)
    //   .then((res) => res.blob())
    //   .then((blob) => {
    //     const bolbUrl = window.URL.createObjectURL(new Blob([blob]));
    //     const link = document.createElement("a");
    //     link.href = bolbUrl;
    //     link.setAttribute(
    //       "download",
    //       `${cookies["user"].firstName || "CustomReport"}.pdf`
    //     );
    //     document.body.appendChild(link);
    //     link.click();
    //     link.remove();
    //   });
    const link = document.createElement("a");
    link.href = pdfLink;
    link.setAttribute(
      "download",
      `${cookies["user"].firstName || "CustomReport"}.pdf`
    );
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function printPDF(pdfLink) {
    const iframe = document.createElement("iframe");
    iframe.src = pdfLink;
    iframe.style.display = "none";
    document.body.appendChild(iframe);
    iframe.onload = () => {
      iframe.contentWindow.print();
      document.body.removeChild(iframe);
    };
  }
  return (
    <div className="assessment-container flex-col align-center bg-blue-001 ">
      {" "}
      <div style={{ padding: "2rem" }}>
        {" "}
        <Image src={logo} alt="logo" />{" "}
      </div>{" "}
      <div className="assessment-main-wrapper flex justify-center relative w-full h-full">
        {" "}
        <div className="assessment-main-container flex-col align-center w-40">
          {" "}
          <h3
            className="lora-medium yellow-C09"
            style={{ margin: "1rem", fontSize: "2rem" }}
          >
            {" "}
            Your custom report is ready!{" "}
          </h3>{" "}
          <p className="generalSans-regular">
            {" "}
            Click below to download your report and find out how to optimize
            your business, available in both digital and print-friendly
            versions.{" "}
          </p>{" "}
          <div
            style={{ gap: "1rem", margin: "2rem 0" }}
            className="flex-col w-full"
          >
            <div
              style={{ gap: "1rem" }}
              className="flex generalSans-medium justify-center"
            >
              <div className="w-25" style={{ textAlign: "right" }}>
                Download
              </div>
              <div>
                <IOSSwitch checked={mode} onChange={handleOnChange}></IOSSwitch>
              </div>
              <div className="w-25" style={{ textAlign: "left" }}>
                Print
              </div>
            </div>{" "}
            <div className="w-full">
              {" "}
              <CustomButton
                onClick={() => {
                  handleStartOver();
                }}
                className="bg-yellow-C09 w-60 rounded-lg white"
              >
                {" "}
                {!mode ? "DOWNLOAD" : "PRINT"} THE REPORT{" "}
              </CustomButton>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <Score width={`${100}%`} bgColor="#C09B30" />{" "}
      </div>{" "}
    </div>
  );
};
export default Index;
