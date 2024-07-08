import React from "react";
const Score = ({ width = "100%", bgColor = "rgba(255, 255, 255, 0.37)" }) => {
  return (
    <div
      style={{
        top: "0",
        width: "60%",
        justifyContent: "start",
        left: "20%",
      }}
      className="absolute flex justify-center score-main"
    >
      <div
        style={{
          height: "0.5rem",
          width: width,
          backgroundColor: bgColor,
        }}
        className="rounded-xl"
      ></div>
    </div>
  );
};

export default Score;
