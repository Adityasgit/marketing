import React from "react";

const Input = ({
  children,
  type = "text",
  padding = "10px 24px",
  width = "100%",
  margin = "0 0 1rem 0",
  bgColor = "white",
  color = "black",
}) => {
  return (
    <input
      type={type}
      placeholder={children}
      className="rounded-sm"
      style={{
        padding: padding,
        width: width,
        margin: margin,
        backgroundColor: bgColor,
        color: color,
      }}
    />
  );
};

export default Input;
