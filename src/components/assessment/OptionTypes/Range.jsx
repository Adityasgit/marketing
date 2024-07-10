import React from "react";
import RadioGroup from "@/shared/customRadioGroup";

const Range = ({ options, questionId }) => {
  return (
    <div
      style={{ gap: "1rem" }}
      className="flex montserrat-regular align-center justify-between"
    >
      <div>Not Really</div>
      <div style={{ cursor: "pointer" }}>
        {" "}
        <RadioGroup questionId={questionId} range={options} />
      </div>
      <div>Absolutely</div>
    </div>
  );
};

export default Range;
