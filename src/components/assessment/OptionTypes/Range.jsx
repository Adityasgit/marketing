import React from "react"
import RadioGroup from "@/shared/customRadioGroup"

const Range = ({ options, questionId ,onSelect}) => {
  return (
    <div className="range-container flex montserrat-regular align-center justify-between">
      <div className="range-label">
        {options[0]?.label ? options[0]?.label : "Not Really"}
      </div>
      <div className="range-radio-group">
        <RadioGroup onSelect={onSelect} questionId={questionId} range={options} />
      </div>
      <div className="range-label">
        {options[options.length - 1]?.label
          ? options[options.length - 1]?.label
          : "Absolutely"}
      </div>
    </div>
  )
}

export default Range
