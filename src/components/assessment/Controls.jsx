import CustomButton from "@/shared/customButton";
import React from "react";

const Controls = ({ onNext, onPrevious, index,lastIndex }) => {
  return (
    <div className="controls-container absolute flex justify-between controls-main">
      <div className="control-button">
        {index !== 0 ? (
          <CustomButton
            className={"bg-transparent border-light-blue-CCE light-blue-CCE"}
            onClick={onPrevious}
          >
            Previous
          </CustomButton>
        ) : (
          <></>
        )}
      </div>

      <div className="control-button">
        <CustomButton
          className={"bg-light-blue-CCE border-light-blue-CCE"}
          onClick={()=>onNext(false)}
          style={{ minWidth: "6.5rem" }}
        >
          {lastIndex === index ? "Submit" : "Next"}
        </CustomButton>
      </div>
    </div>
  );
};

export default Controls;
