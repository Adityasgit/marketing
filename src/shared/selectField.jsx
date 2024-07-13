"use client";

import Image from "next/image";
import selectarr from "../../assets/svg/selectArrow.svg";
import tick from "../../assets/svg/tick.svg";
import React, { useState } from "react";

const SelectField = ({ options, value, onChange }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(value);

  const handleSelect = (option) => {
    setSelected(option);
    setOpen(false);
    onChange(option);
  };

  return (
    <div className="relative w-full black">
      <div
        className="rounded-sm pointer bg-white"
        style={{
          width: "100%",
          padding: "10px 40px 10px 24px",
          marginTop: "1rem",
        }}
        onClick={() => setOpen((prev) => !prev)}
      >
        {selected}
        <div
          className="absolute pointer"
          style={{ top: "3px", right: "0.75rem" }}
        >
          <Image src={selectarr} alt=">" />
        </div>
      </div>
      {open && (
        <div
          className="absolute rounded-sm bg-white w-full"
          style={{
            zIndex: "5",
            overflow: "auto",
            maxHeight: "10rem",
            marginTop: "6px",
            paddingLeft: "2rem",
            boxShadow: "0px 2px 4px 0px rgba(0, 0, 0, 0.25)",
          }}
        >
          {options &&
            options.map((option, idx) => (
              <div
                className="pointer relative flex"
                key={idx}
                onClick={() => handleSelect(option)}
                style={{ textWrap: "nowrap" }}
              >
                {option}
                {selected === option && (
                  <Image
                    src={tick}
                    className="absolute"
                    alt="-->"
                    style={{ left: "-1.6rem" }}
                  />
                )}
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default SelectField;
