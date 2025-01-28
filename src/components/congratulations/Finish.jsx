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
import { Spinner } from "react-bootstrap";

const Index = ({ coach }) => {
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState(false);
  const handleOnChange = () => {
    setMode((p) => !p);
  };
  const back = "<";

  const { push } = useRouter();
  const { setRouter } = useContext(RouterContext);
  const { fetchReport, removeAssessment } = useContext(QuestionContext);
  const { getUser, deleteUser } = useContext(UserContext);
  const [cookies] = useCookies("user");

  const handleStartOver = async () => {
    setLoading(true);
    const link = await fetchReport(coach);
    try {
      if (mode) {
        // printPDF(link);
      } else {
        downloadPDF(link);
      }
    } catch (error) {
    }
    finally {
      window.open(link, "_blank")
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!getUser.uuid) {
      setRouter("getstarted");
    }
  }, []);

  useEffect(() => {
    removeAssessment()
  }, [])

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
    const iframe = document.createElement("iframe");
    iframe.style.position = "absolute";
    iframe.style.width = "0px";
    iframe.style.height = "0px";
    iframe.style.border = "none";
    iframe.src = pdfLink;

    iframe.onload = function () {
      setTimeout(() => {
        iframe.contentWindow.print();
        document.body.removeChild(iframe);
      }, 500);
    };

    document.body.appendChild(iframe);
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
            Please get in touch with your coach to get the detailed report and find out how to optimize
            your business, available in both digital and print-friendly
            versions.
          </p>
          <div className="button-container flex-col w-full">
            {/* <div className="switch-container generalSans-medium flex justify-center gap-4">
              <div className="switch-label">Download</div>
              <IOSSwitch checked={mode} onChange={handleOnChange} />
              <div className="switch-label">Print</div>
            </div> */}
            {/* <div className="w-full flex justify-center">
              <CustomButton
                onClick={handleStartOver}
                className={`custom-button flex align-center gap-3 ${
                  mode ? "bg-yellow-C09 white" : "bg-white blue-001"
                }`}
                disabled={loading}
              >
                {loading && <Spinner size="sm" />} {!mode ? "DOWNLOAD" : "PRINT"} THE
                REPORT{loading && "..."}
              </CustomButton>
            </div> */}
            <div
              className="pointer cursor-pointer flex gap-2 align-center justify-center"
              onClick={() => {
                push("/");
                setRouter("getstarted");
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.6168 11H4.5835"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M11.0002 17.4166L4.5835 10.9999L11.0002 4.58325"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              Go Back to Home
            </div>
          </div>
        </div>
        <Score width={`${100}%`} bgColor="#C09B30" />
      </div>
    </div>
  );
};

export default Index;
