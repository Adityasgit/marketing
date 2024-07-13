import React from "react";

const Score = ({ width = "100%", bgColor = "rgba(255, 255, 255, 0.37)" }) => {
  return (
    <div className="score-container absolute flex justify-center score-main">
      <div
        className="score-bar rounded-xl"
        style={{
          width: width,
          backgroundColor: bgColor,
        }}
      ></div>
    </div>
  );
};

export default Score;
