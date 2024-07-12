import { UserContext } from "@/utils/UserContext";
import SelectField from "@/shared/selectField";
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

const jonTitleOptions = [
  "Business Owner/CEO",
  "C-Suite/Executive",
  "Vice President",
  "Director",
  "Manager",
  "Employee",
  "Other",
];
const selfRoleOptions = [
  "I'm a business owner (not a consultant or agency)",
  "I own a marketing business",
  "I'm interested in starting a marketing business",
  "I'm a business coach",
  "I'm a life coach",
  "I'm a consultant",
  "I'm interested in starting a coaching business",
  "Other",
];
const BusinessInfoForm = ({ error }) => {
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
        <div>1. Job Title *</div>
        <SelectField
          options={jonTitleOptions}
          value={jobTitle}
          onChange={(value) => setJobTitle(value)}
        />
      </div>
      <div className="w-full">
        <div>2. Which best describes you? *</div>
        <SelectField
          options={selfRoleOptions}
          value={selfDescription}
          onChange={(value) => setSelfDescription(value)}
        />
      </div>
      <div>
        <div>
          3. Which best describes the area you work in or your business? *
        </div>
        <div className="flex">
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
        <div style={{ color: "red", fontSize: "0.75rem" }}>
          {error.industry ? error.industry : ""}
        </div>
      </div>
      <div>
        <div>4. What&#39;s your company&#39;s annual revenue? *</div>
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
        <div style={{ color: "red", fontSize: "0.75rem" }}>
          {error.annualRevenue ? error.annualRevenue : ""}
        </div>{" "}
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
        <div style={{ color: "red", fontSize: "0.75rem" }}>
          {error.employeeCount ? error.employeeCount : ""}
        </div>
      </div>
    </div>
  );
};

export default BusinessInfoForm;
