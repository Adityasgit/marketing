import { QuestionContext } from "@/utils/QustionContext"
import { UserContext } from "@/utils/UserContext"
import React, { useContext, useEffect, useState } from "react"
import { useCookies } from "react-cookie"

const RadioGroup = ({ range, questionId, onNext }) => {
  const { saveCurrentAnswer, saveAnswerApi } = useContext(QuestionContext)
  const { getUser } = useContext(UserContext)
  const [cookies] = useCookies(["assessment"])
  const [selected, setSelected] = useState(
    cookies["assessment"].answers[questionId]
  )

  useEffect(() => {
    setSelected(cookies["assessment"].answers[questionId])
  }, [questionId])
  return (
    <div className="flex justify-center align-center">
      {range.map((i, idx) =>
        range.length - 1 > idx ? (
          <div
            key={idx}
            className="flex align-center"
            onClick={async () => {
              setSelected(i.uuid)

              await saveCurrentAnswer({
                optionUuid: i.uuid,
                questionUuid: questionId
              })
              await saveAnswerApi({
                optionUuid: i.uuid,
                questionUuid: questionId
              })
              onNext(true)
            }}
          >
            <Circle width={"15px"} toggle={selected === i.uuid} />
            <Line width={"3rem"} height={"1px"} />
          </div>
        ) : (
          <div key={idx}></div>
        )
      )}
      <div
        onClick={async () => {
          setSelected(range[range.length - 1].uuid)
          await saveCurrentAnswer({
            optionUuid: range[range.length - 1].uuid,
            questionUuid: questionId
          })
          await saveAnswerApi({
            optionUuid: range[range.length - 1].uuid,
            questionUuid: questionId
          })
          onNext(true)
        }}
      >
        {" "}
        <Circle
          width={"15px"}
          toggle={selected === range[range.length - 1].uuid}
        />
      </div>
    </div>
  )
}

export default RadioGroup
const Line = ({ width, height }) => {
  return (
    <div
      style={{
        width: width,
        height: height,
        border: "1px solid white",
        borderBottom: "0",
        borderLeft: "0",
        borderRight: "0"
      }}
      className="radio-line"
    ></div>
  )
}
const Circle = ({ width, toggle }) => {
  return (
    <div
      style={{
        width: width,
        height: width,
        borderRadius: "50%",
        border: "1px solid white",
        cursor: "pointer"
      }}
      className={toggle ? "bg-white" : "bg-transparent"}
    ></div>
  )
}
