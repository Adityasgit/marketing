import CustomButton from "@/shared/customButton"
import { QuestionContext } from "@/utils/QustionContext"
import { UserContext } from "@/utils/UserContext"
import React, { useContext, useEffect, useState } from "react"
import { useCookies } from "react-cookie"

const Binary = ({ options, questionId, onSelect }) => {

  const [cookies] = useCookies("assessment")
  const [selected, setSelected] = useState(
    cookies["assessment"]?.answers[questionId] || null
  )
    const { saveCurrentAnswer } = useContext(QuestionContext)

  useEffect(() => {
    setSelected(cookies["assessment"]?.answers[questionId] || null)
  }, [questionId])
  console.log(cookies["assessment"])
  return (
    <div className="binary-options-container flex-col">
      {options &&
        options.map((i, idx) => (
          <CustomButton
            key={idx}
            className={`binary-option-button ${
              i.uuid === selected ? "selected" : ""
            }`}
            onClick={async() => {
              setSelected(i.uuid)
               await saveCurrentAnswer({
                  optionUuid: i.uuid,
                  questionUuid: questionId,
                })
            }}
          >
            {options?.[idx].label}
          </CustomButton>
        ))}
    </div>
  )
}

export default Binary
