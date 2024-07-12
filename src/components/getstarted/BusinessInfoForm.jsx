import { UserContext } from "@/utils/UserContext";
import Image from "next/image";
import selectarr from "../../../assets/svg/selectArrow.svg";
import React, { useContext, useEffect, useState } from "react";

const industryOptions = [
  "Technology",
  "Education",
  "Health Care",
  "Retail",
  "Manufacturing",
  "Construction",
  "Entertainment/Media",
  "Finance",
  "Non-profit",
  "Religious Non-profit Organization",
  "Marketing / Advertising",
  "Coaching / Consulting",
  "Legal",
  "Real Estate",
  "Direct Sales",
  "Other",
];
const annualRevenueOptions = [
  "$0 - $100k",
  "$100k - $250k",
  "$250k - $500k",
  "$500k - $1mm",
  "$1mm - $10mm",
  "$10mm - $25mm",
  "$25mm+",
];
const empolyeeCountOptions = [
  "It's just me",
  "1 - 3",
  "4 - 10",
  "11 - 25",
  "26 - 50",
  "51 - 100",
  "101 - 250",
  "251+",
];
const BusinessInfoForm = () => {
  const [jobTitle, setJobTitle] = useState("Business Owner/CEO");
  const [selfDescription, setSelfDescription] = useState(
    "I'm a business owner (not a consultant or agency)"
  );
  const [industry, setIndustry] = useState(null);
  const [annualRevenue, setAnnualRevenue] = useState(null);
  const [employeeCount, setEmployeeCount] = useState(null);
  const { setUserInfo, getUser } = useContext(UserContext);
  useEffect(() => {
    setUserInfo({
      ...getUser,
      jobTitle,
      selfDescription,
      industry,
      annualRevenue,
      employeeCount,
    });
  }, [jobTitle, selfDescription, industry, annualRevenue, employeeCount]);
  return (
    <div className="business-form-container montserrat-medium w-full flex-col justify-start align-center">
      <div className="w-full">
        <div>1. Job Title</div>
        <div className="relative">
          <select
            className="rounded-sm"
            style={{ width: "100%", padding: "10px 40px", marginTop: "1rem" }}
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          >
            <option value="Business Owner/CEO">Business Owner/CEO</option>
            <option value="C-Suite/Executive">C-Suite/Executive</option>
            <option value="Vice President">Vice President</option>
            <option value="Director">Director</option>
            <option value="Manager">Manager</option>
            <option value="Employee">Employee</option>
            <option value="Other">Other</option>
          </select>
          <div
            className="absolute"
            style={{ top: "1.25rem", right: "0.75rem" }}
          >
            <Image src={selectarr} alt=">"></Image>
          </div>
        </div>
      </div>
      <div className="w-full">
        <div>2. Which best describes you?</div>
        <div className="relative">
          <select
            className="rounded-sm"
            style={{ width: "100%", padding: "10px 40px", marginTop: "1rem" }}
            value={selfDescription}
            onChange={(e) => setSelfDescription(e.target.value)}
          >
            <option value="I'm a business owner (not a consultant or agency)">
              I&#39;m a business owner (not a consultant or agency)
            </option>
            <option value="I own a marketing business">
              I own a marketing business
            </option>
            <option value=" I'm intersted in starting a marketing business">
              I&#39;m intersted in starting a marketing business
            </option>
            <option value="I'm a business coach">
              I&#39;m a business coach
            </option>
            <option value="I'm a life coach">I&#39;m a life coach</option>
            <option value="I'm a consultant">I&#39;m a consultant</option>
            <option value="I'm intersted in starting a coaching business">
              I&#39;m intersted in starting a coaching business
            </option>
            <option value="Other">Other</option>
          </select>
          <div
            className="absolute"
            style={{ top: "1.25rem", right: "0.75rem" }}
          >
            <Image src={selectarr} alt=">"></Image>
          </div>
        </div>
      </div>
      <div>
        <div>
          3. Which best describes the area you work in or your business??
        </div>
        <div className="flex" style={{ gap: "1rem", flexWrap: "wrap" }}>
          {industryOptions.map((opt, idx) => (
            <div
              className={`${
                opt === industry ? "bg-blue-023 white" : "bg-white black"
              }`}
              key={idx}
              onClick={() => setIndustry(opt)}
            >
              {opt}
            </div>
          ))}
        </div>
      </div>
      <div>
        <div>4. What&#39;s your company&#39;s annual revenue?</div>
        <div className="flex" style={{ gap: "1rem", flexWrap: "wrap" }}>
          {" "}
          {annualRevenueOptions.map((opt, idx) => (
            <div
              className={`${
                opt === annualRevenue ? "bg-blue-023 white" : "bg-white black"
              }`}
              key={idx}
              onClick={() => setAnnualRevenue(opt)}
            >
              {opt}
            </div>
          ))}
        </div>
      </div>
      <div>
        <div>5. How many employees do you have? *</div>
        <div className="flex" style={{ gap: "1rem", flexWrap: "wrap" }}>
          {" "}
          {empolyeeCountOptions.map((opt, idx) => (
            <div
              className={`${
                opt === employeeCount ? "bg-blue-023 white" : "bg-white black"
              }`}
              key={idx}
              onClick={() => setEmployeeCount(opt)}
            >
              {opt}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BusinessInfoForm;
