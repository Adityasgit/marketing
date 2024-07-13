import React from "react";
import RadioGroup from "@/shared/customRadioGroup";

const Range = ({ options, questionId }) => {
  return (
    <div className="range-container flex montserrat-regular align-center justify-between">
      <div className="range-label">Not Really</div>
      <div className="range-radio-group">
        <RadioGroup questionId={questionId} range={options} />
      </div>
      <div className="range-label">Absolutely</div>
    </div>
  );
};

export default Range;
