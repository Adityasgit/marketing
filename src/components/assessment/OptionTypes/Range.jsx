import React from "react";
import RadioGroup from "@/shared/customRadioGroup";
const Range = () => {
  return (
    <div style={{ gap: "1rem" }} className="flex justify-between">
      <div>Not Really</div>
      <div>
        {" "}
        <RadioGroup range={[1, 2, 3, 4, 5]} />
      </div>
      <div>Absolutely</div>
    </div>
  );
};

export default Range;
