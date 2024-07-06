import CustomButton from "@/shared/customButton";
import React from "react";

const Binary = ({ options }) => {
  return (
    <div className="flex-col" style={{ gap: "1rem", minWidth: "8rem" }}>
      {options ? (
        options.map((i, idx) => (
          <>
            {" "}
            <CustomButton>{options?.[idx].label}</CustomButton>
          </>
        ))
      ) : (
        <>
          {" "}
          <CustomButton>Yes</CustomButton>
          <CustomButton>No</CustomButton>
        </>
      )}
    </div>
  );
};

export default Binary;
