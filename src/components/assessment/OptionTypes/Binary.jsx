import CustomButton from "@/shared/customButton"
import { QuestionContext } from "@/utils/QustionContext"
import { UserContext } from "@/utils/UserContext"
import React, { useContext, useEffect, useState } from "react"

const Binary = ({ options, questionId, onNext }) => {

  const { saveCurrentAnswer,getAssessment: { answers = {} },saveAnswerApi } = useContext(QuestionContext)
  const [selected, setSelected] = useState(
    answers[questionId] || null
  )

  useEffect(() => {
    setSelected(answers[questionId] || null)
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
              setSelected(i.uuid)
               await saveCurrentAnswer({
                  optionUuid: i.uuid,
                  questionUuid: questionId,
                })
                await saveAnswerApi(
                  {
                    optionUuid: i.uuid,
                  questionUuid: questionId,
                  }
                )
                  onNext(true,i.uuid);
            }}
          >
            {options?.[idx].label}
          </CustomButton>
        ))}
    </div>
  )
}

export default Binary
