import React, { useContext, useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { QuestionContext } from "@/utils/QustionContext";
import { UserContext } from "@/utils/UserContext";
import { CURRENCY, PERCENTAGE } from "../Main";

const Numberd = ({ questionId, options, type }) => {
  const [cookies] = useCookies(["assessment"]);
  const [error, setError] = useState(false);
  const { saveCurrentAnswer } = useContext(QuestionContext);
  const { getUser } = useContext(UserContext);

  // Keep only numeric value in state
  const [numericValue, setNumericValue] = useState(
    cookies["assessment"]?.values?.[questionId] || ""
  );

  // Validate the numeric value
  useEffect(() => {
    if (numericValue === "") {
      setError(false);
      return;
    }

    const value = parseFloat(numericValue);

    if (isNaN(value)) {
      setError("Only numeric values!");
      return;
    }

    if (value < 0) {
      setError("Value should be positive!");
      return;
    }

    if (type === PERCENTAGE && value > 100) {
      setError("Value should be less than or equal to 100!");
      return;
    }

    setError(false);
  }, [numericValue, type]);

  // Handle change logic to strip symbol
  const handleChange = (e) => {
    let rawValue = e.target.value;

    // Strip off '%' when type is percentage or '$' when type is currency
    rawValue = rawValue.replace(/[%$]/g, ""); // Remove % or $

    // Allow only numbers and dots
    rawValue = rawValue.replace(/[^0-9.]/g, "");
    saveCurrentAnswer(
      {
        questionUuid: questionId,
        userUuid: getUser.uuid,
        optionUuid: options[0].uuid,
      },
      rawValue
    );
    // Set only numeric value in state
    setNumericValue(rawValue);
  };

  // Format the value based on type for display purposes
  const getFormattedValue = () => {
    if (numericValue === "") return "";
    if (type === CURRENCY) return `$${numericValue}`;
    if (type === PERCENTAGE) return `${numericValue}%`;
    return numericValue;
  };

  return (
    <div className="number-input-container flex-col">
      <input
        value={getFormattedValue()} // Show formatted value
        className="number-input"
        placeholder={
          type === CURRENCY
            ? "Enter Amount"
            : type === PERCENTAGE
            ? "Enter Percentage"
            : "Enter a Number"
        }
        onChange={handleChange} // Call the function that strips '%' or '$' symbol
      />
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default Numberd;
