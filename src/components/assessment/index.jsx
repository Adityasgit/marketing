import Image from "next/image"
import React, { useContext, useEffect, useState } from "react"
import logo from "../../../assets/svg/logo-white.svg"
import Main, {
  CURRENCY,
  NUMBER,
  PERCENTAGE,
  TABLE
} from "../../components/assessment/Main"
import Score from "../../components/assessment/Score"
import Controls from "../../components/assessment/Controls"
import { QuestionContext } from "@/utils/QustionContext"
import { useRouter } from "next/router"
import { UserContext } from "@/utils/UserContext"
import { RouterContext } from "@/utils/RouterContext"
import { toast, ToastContainer } from "react-toastify"

const Index = () => {
  const { push } = useRouter()
  const { setRouter } = useContext(RouterContext)
  const {
    getAssessment,
    setAssessment,
    getTotalQuestions,
    getQuestions: question,
    fetchQuestions,
    saveAnswerApi,
    saveCurrentAnswer
  } = useContext(QuestionContext)
  const { getUser } = useContext(UserContext)
  const [currentQuestionId, setCurrentQuestionId] = useState(null)
  const router = useRouter()

  useEffect(() => {
    if (!getUser.uuid) {
      setRouter("getstarted")
    }
  }, [])

  useEffect(() => {
    const ass = getAssessment
    if (ass && ass.progress) {
      setCurrentQuestionId(ass.progress)
    } else {
      setCurrentQuestionId(question?.[0]?.uuid)
    }
  }, [question, getAssessment])

  useEffect(() => {
    if (question.length > 1) return
    const fetch = async () => {
      await fetchQuestions()
    }
    fetch()
  }, [question])

  // useEffect(() => {
  //   const answers = getAssessment.answers
  //   if (Object.keys(answers).length === getTotalQuestions) {
  //     setRouter("congratulations")
  //   }
  // }, [getAssessment, getTotalQuestions])

  const handleNextQuestion = async (instant = true) => {
    const currentIndex = question.findIndex((q) => q.uuid === currentQuestionId)
    if (!instant && !getAssessment.answers[currentQuestionId]) {
      return toast("Please answer the question before proceeding.", { style: { color: "white", background: "black", }, hideProgressBar: true })
    }

    if ([NUMBER, PERCENTAGE, CURRENCY].includes(question[currentIndex].type)) {
      if (Number(getAssessment.values?.[currentQuestionId])) {
        await saveAnswerApi(
          {
            questionUuid: currentQuestionId,
            optionUuid: getAssessment.answers?.[currentQuestionId]
          },
          getAssessment.values?.[currentQuestionId]
        )
      }
    }
    if ([TABLE].includes(question[currentIndex].type)) {
      console.log(getAssessment?.answers?.[currentQuestionId])
      console.log(question[currentIndex]?.questions?.length)
      if (!instant && Object.keys(getAssessment?.answers?.[currentQuestionId] || {}).length !== question[currentIndex]?.questions?.length) {
        return toast("Please answer all questions before proceeding.", { style: { color: "white", background: "black", }, hideProgressBar: true })
      }
    }

    if (currentIndex === question.length - 1) {
      setRouter("congratulations")
      return
    }
    let nextIndex =
      currentIndex + 1 < question.length ? currentIndex + 1 : currentIndex

    let nextQuestion = question[nextIndex]
    let nextQuestionId = nextQuestion.uuid
    setAssessment({
      onGoing: true,
      progress: nextQuestionId
    })
    setTimeout(() => {
      setCurrentQuestionId(nextQuestionId)
    }, 400)
  }

  const handlePreviousQuestion = () => {
    const currentIndex = question.findIndex((q) => q.uuid === currentQuestionId)

    // Start by assuming the previous index is one step back
    let previousIndex = currentIndex - 1

    // Ensure the index doesn't go below 0 (prevent out-of-bounds access)
    previousIndex = previousIndex >= 0 ? previousIndex : 0

    const previousQuestionId = question[previousIndex].uuid

    // Update the assessment with the new progress and set the current question to the previous one
    setAssessment({
      onGoing: true,
      progress: previousQuestionId
    })

    setCurrentQuestionId(previousQuestionId)
  }

  const progressPercent =
    ((question.findIndex((q) => q.uuid === currentQuestionId) + 1) /
      getTotalQuestions) *
    100
  const currentQuestion = question.find((q) => q.uuid === currentQuestionId)

  return (
    <div className="assessment-container flex-col align-center">
      <div className="logo-container pointer" onClick={() => push("/")}>
        <Image src={logo} className="logo-image" alt="logo" />
      </div>
      <div className="assessment-main-wrapper flex justify-center relative w-full h-full">
        {currentQuestion ? (
          <div className="d-flex flex-col align-center w-full"> 
            <Main
              question={currentQuestion}
              index={
                question.findIndex((q) => q.uuid === currentQuestionId) + 1
              }
              totalQuestions={getTotalQuestions}
              onNext={handleNextQuestion}
              onPrevious={handlePreviousQuestion}
              lastIndex={question?.length-1}
            />
            <Score />
            <Score width={`${progressPercent}%`} bgColor="#CCE5FF" />
            <ToastContainer 
              closeButtonProps={{ style: { color: "white" } }}
            />

          </div>
        ) : (
          <></>
        )}
      </div>
    </div>
  )
}

export default Index
