import CustomButton from "@/shared/customButton";
import { QuestionContext } from "@/utils/QustionContext";
import { UserContext } from "@/utils/UserContext";
import React, { useContext, useEffect, useState } from "react";
import { useCookies } from "react-cookie";

const Numberd = ({ questionId, options }) => {
  const [cookies] = useCookies(["assessment"]);
  const [error, setError] = useState(false);
  const { saveCurrentAnswer } = useContext(QuestionContext);
  const { getUser } = useContext(UserContext);
  const [value, setValue] = useState(
    cookies["assessment"].values?.[questionId] || ""
  );
  useEffect(() => {
    if (value === "") {
      setError(false);
      return;
    }
    if (!Number(value)) {
      setError("Only numeric values!");
      return;
    } else {
      setError(false);
    }
    if (value < 0) {
      setError("Value should be positive!");
      return;
    } else {
      setError(false);
    }
  }, [value]);

  return (
    <div className="number-input-container flex-col">
      <input
        value={value}
        className="number-input"
        placeholder="Enter a Number"
        onChange={(e) => {
          setValue(e.target.value);
          const value = e.target.value;
          saveCurrentAnswer(
            {
              questionUuid: questionId,
              userUuid: getUser.uuid,
              optionUuid: options[0].uuid,
            },
            value
          );
          console.log("saved");
        }}
      />
      {error ? <div className="error-message">{error}</div> : ""}
    </div>
  );
};

export default Numberd;
