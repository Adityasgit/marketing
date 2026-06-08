import Image from "next/image"
import React, { useContext, useEffect, useState } from "react"
import logo from "../../../assets/svg/logo-white.svg"
import Main, {
  CATEGORY_GATE,
  CURRENCY,
  NUMBER,
  PERCENTAGE,
  TABLE
} from "../../components/assessment/Main"
import Score from "../../components/assessment/Score"
import { QuestionContext } from "@/utils/QustionContext"
import { useRouter } from "next/router"
import { UserContext } from "@/utils/UserContext"
import { RouterContext } from "@/utils/RouterContext"
import { toast, ToastContainer } from "react-toastify"
import {
  findNextVisibleIndex,
  getLastCountableIndex,
  getProgressPercent,
  getQuestionDisplayIndex,
  getCountableQuestions,
  isCategoryGate,
  isGateYesOption,
  resolveProgressToVisibleId,
} from "@/utils/categoryGate"

const Index = () => {
  const { push } = useRouter()
  const { setRouter } = useContext(RouterContext)
  const {
    getAssessment,
    setAssessment,
    getQuestions: question,
    fetchQuestions,
    saveAnswerApi,
  } = useContext(QuestionContext)
  const { getUser } = useContext(UserContext)
  const [currentQuestionId, setCurrentQuestionId] = useState(null)

  useEffect(() => {
    if (!getUser.uuid) {
      setRouter("getstarted")
    }
  }, [])

  useEffect(() => {
    if (!question?.length) return

    const ass = getAssessment
    const categoryGates = ass?.categoryGates || {}
    const progressExists = question.some((q) => q.uuid === ass?.progress)

    let targetId =
      ass?.progress && progressExists ? ass.progress : question[0]?.uuid

    targetId = resolveProgressToVisibleId(question, targetId, categoryGates)

    setCurrentQuestionId(targetId)
    if (targetId !== ass?.progress) {
      setAssessment({ progress: targetId, onGoing: true })
    }
  }, [question])

  useEffect(() => {
    if (question.length > 1) return
    const fetch = async () => {
      await fetchQuestions()
    }
    fetch()
  }, [question])

  const helpSkip = (sequence, optionUuid) => {
    const sourceQuestion = question.find((q) => q.questionSequence === sequence)
    if (!sourceQuestion) return false

    if (!optionUuid) {
      optionUuid = getAssessment.answers?.[sourceQuestion.uuid]
    }

    return sourceQuestion?.questionOptions?.[1]?.uuid === optionUuid
  }

  const goToIndex = (index) => {
    if (index >= question.length) {
      setRouter("congratulations")
      return
    }

    if (index < 0) return

    const nextQuestionId = question[index].uuid
    setAssessment({
      onGoing: true,
      progress: nextQuestionId,
    })
    setCurrentQuestionId(nextQuestionId)
  }

  const handleNextQuestion = async (instant = true, optionUuid = false) => {
    const currentIndex = question.findIndex((q) => q.uuid === currentQuestionId)
    if (currentIndex === -1) return

    const current = question[currentIndex]
    const categoryGates = getAssessment.categoryGates || {}

    if (
      !instant &&
      !isCategoryGate(current) &&
      !getAssessment.answers[currentQuestionId]
    ) {
      return toast("Please answer the question before proceeding.", {
        style: { color: "white", background: "black" },
        hideProgressBar: true,
      })
    }

    if ([NUMBER, PERCENTAGE, CURRENCY].includes(current?.type)) {
      if (Number(getAssessment.values?.[currentQuestionId])) {
        await saveAnswerApi(
          {
            questionUuid: currentQuestionId,
            optionUuid: getAssessment.answers?.[currentQuestionId],
          },
          getAssessment.values?.[currentQuestionId]
        )
      }
    }

    if (current?.type === TABLE || (!current?.type && current?.questions)) {
      if (
        !instant &&
        Object.keys(getAssessment?.answers?.[currentQuestionId] || {}).length !==
          current?.questions?.length
      ) {
        return toast("Please answer all questions before proceeding.", {
          style: { color: "white", background: "black" },
          hideProgressBar: true,
        })
      }
    }

    if (currentIndex === question.length - 1) {
      setRouter("congratulations")
      return
    }

    let nextIndex = currentIndex + 1
    let gatesForNav = categoryGates

    if (isCategoryGate(current)) {
      gatesForNav = {
        ...categoryGates,
        [current.categoryKey]: isGateYesOption(current, optionUuid),
      }

      if (!isGateYesOption(current, optionUuid)) {
        nextIndex = findNextVisibleIndex(
          question,
          currentIndex + 1,
          gatesForNav,
          1
        )
      }
    } else if (
      (helpSkip(1, optionUuid) && current?.questionSequence === 1) ||
      (helpSkip(4, optionUuid) && current?.questionSequence === 4) ||
      (helpSkip(17, optionUuid) && current?.questionSequence === 17)
    ) {
      nextIndex++
    }

    nextIndex = findNextVisibleIndex(question, nextIndex, gatesForNav, 1)

    goToIndex(nextIndex)
  }

  const handlePreviousQuestion = () => {
    const currentIndex = question.findIndex((q) => q.uuid === currentQuestionId)
    if (currentIndex <= 0) return

    const categoryGates = getAssessment.categoryGates || {}

    let previousIndex = currentIndex - 1

    if (helpSkip(1) && question[currentIndex]?.questionSequence === 3) {
      previousIndex = question.findIndex((q) => q.questionSequence === 1)
    }
    if (helpSkip(4) && question[currentIndex]?.questionSequence === 6) {
      previousIndex = question.findIndex((q) => q.questionSequence === 4)
    }
    if (helpSkip(17) && question[currentIndex]?.questionSequence === 19) {
      previousIndex = question.findIndex((q) => q.questionSequence === 17)
    }

    previousIndex = findNextVisibleIndex(
      question,
      previousIndex,
      categoryGates,
      -1
    )

    if (previousIndex < 0) previousIndex = 0

    goToIndex(previousIndex)
  }

  const categoryGates = getAssessment.categoryGates || {}
  const displayTotal = getCountableQuestions(question, categoryGates).length
  const displayIndex = getQuestionDisplayIndex(
    question,
    currentQuestionId,
    categoryGates
  )
  const progressPercent = getProgressPercent(
    question,
    currentQuestionId,
    categoryGates
  )
  const currentFullIndex = question.findIndex(
    (q) => q.uuid === currentQuestionId
  )
  const lastCountableFullIndex = getLastCountableIndex(question, categoryGates)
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
              index={displayIndex}
              totalQuestions={displayTotal}
              onNext={handleNextQuestion}
              onPrevious={handlePreviousQuestion}
              navigableIndex={currentFullIndex}
              lastIndex={lastCountableFullIndex}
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
