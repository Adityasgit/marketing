import CustomButton from "@/shared/customButton"
import { QuestionContext } from "@/utils/QustionContext"
import { UserContext } from "@/utils/UserContext"
import React, { useContext, useEffect, useState } from "react"
import { useCookies } from "react-cookie"

const Binary = ({ options, questionId, onSelect }) => {
  const { saveCurrentAnswer } = useContext(QuestionContext)
  const { getUser } = useContext(UserContext)
  const [cookies] = useCookies("assessment")
  const [selected, setSelected] = useState(
    cookies["assessment"]?.answers[questionId] || null
  )
  useEffect(() => {
    setSelected(cookies["assessment"]?.answers[questionId] || null)
  }, [questionId])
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
              if (getUser.uuid) {
               await saveCurrentAnswer({
                  optionUuid: i.uuid,
                  questionUuid: questionId,
                  userUuid: getUser.uuid
                })
              }
              setSelected(i.uuid)
              onSelect({
                answer: i.uuid,
                targetQuestionUuid: questionId,
                value: null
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
