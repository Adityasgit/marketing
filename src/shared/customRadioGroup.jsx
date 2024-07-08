import React, { useState } from "react";

const RadioGroup = ({ range }) => {
  const [selected, setSelected] = useState(0);
  return (
    <div className="flex justify-center align-center">
      {range.map((i, idx) =>
        range.length - 1 > idx ? (
          <div
            key={idx}
            className="flex align-center"
            onClick={() => setSelected(idx)}
          >
            <Circle width={"15px"} toggle={selected === idx} />
            <Line width={"3rem"} height={"1px"} />
          </div>
        ) : (
          <></>
        )
      )}
      <div onClick={() => setSelected(range.length - 1)}>
        {" "}
        <Circle width={"15px"} toggle={selected === range.length - 1} />
      </div>
    </div>
  );
};

export default RadioGroup;
const Line = ({ width, height }) => {
  return (
    <div
      style={{
        width: width,
        height: height,
        border: "1px solid white",
        borderBottom: "0",
        borderLeft: "0",
        borderRight: "0",
      }}
      className="radio-line"
    ></div>
  );
};
const Circle = ({ width, toggle }) => {
  return (
    <div
      style={{
        width: width,
        height: width,
        borderRadius: "50%",
        border: "1px solid white",
      }}
      className={toggle ? "bg-white" : "bg-transparent"}
    ></div>
  );
};
