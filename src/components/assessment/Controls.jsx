import CustomButton from "@/shared/customButton";
import React from "react";

const Controls = ({ onNext, onPrevious, index }) => {
  return (
    <div
      style={{ top: "35%", width: "100%" }}
      className="absolute flex justify-between controls-main "
    >
      <div style={{ margin: "0 6rem" }}>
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

      <div style={{ margin: "0 6rem" }}>
        {" "}
        <CustomButton
          className={" bg-light-blue-CCE border-light-blue-CCE"}
          onClick={onNext}
          style={{ minWidth: "6.5rem" }}
        >
          Next
        </CustomButton>
      </div>
    </div>
  );
};

export default Controls;
