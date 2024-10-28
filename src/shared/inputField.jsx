import React from "react";

const Input = ({
  children,
  type = "text",
  padding = "10px 24px",
  width = "100%",
  margin = "0 0 1rem 0",
  bgColor = "white",
  color = "black",
  onChange,
  name,
  className,
  value,
}) => {
  return (
    <div>
      {name && <p className="f-s-16 grey-808">{name}</p>}
      <input
        type={type}
        placeholder={children}
        onChange={onChange}
        value={value}
        className={"rounded-sm" + (className ? " " + className : "")}
        style={{
          padding: padding,
          width: width,
          margin: margin,
          backgroundColor: bgColor,
          color: color,
          borderStyle: "solid",
          border: "none",
        }}
      />
    </div>
  );
};

export default Input;
