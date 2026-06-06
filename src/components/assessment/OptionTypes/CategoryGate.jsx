import CustomButton from "@/shared/customButton";
import { QuestionContext } from "@/utils/QustionContext";
import React, { useContext, useEffect, useState } from "react";

const CategoryGate = ({ options, categoryKey, onNext }) => {
  const { getAssessment, setAssessment } = useContext(QuestionContext);
  const categoryGates = getAssessment.categoryGates || {};

  const savedSelection =
    categoryGates[categoryKey] === true
      ? options?.[0]?.uuid
      : categoryGates[categoryKey] === false
        ? options?.[1]?.uuid
        : null;

  const [selected, setSelected] = useState(savedSelection);

  useEffect(() => {
    setSelected(savedSelection);
  }, [categoryKey, savedSelection]);

  return (
    <div className="binary-options-container flex-col">
      {options?.map((option, idx) => (
        <CustomButton
          key={option.uuid}
          className={`binary-option-button ${
            option.uuid === selected ? "selected" : ""
          }`}
          onClick={() => {
            setSelected(option.uuid);
            setAssessment({
              categoryGates: {
                ...categoryGates,
                [categoryKey]: idx === 0,
              },
            });
            onNext(true, option.uuid);
          }}
        >
          {option.label}
        </CustomButton>
      ))}
    </div>
  );
};

export default CategoryGate;
