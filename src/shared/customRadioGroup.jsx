import React, { useState } from "react";

const RadioGroup = ({ range }) => {
  const [selected, setSelected] = useState(0);
  return (
    <div style={{ gap: "2rem" }} className="flex">
      {range.map((i) => (
        <div key={i} onClick={() => setSelected(i)}>
          <input type="radio" value={i + 1} checked={selected === i} />
        </div>
      ))}
    </div>
  );
};

export default RadioGroup;
