import Image from "next/image"
import React, { useContext, useEffect, useState } from "react"
import logo from "../../../assets/svg/logo-white.svg"
import Main, {
  CURRENCY,
  NUMBER,
  PERCENTAGE
} from "../../components/assessment/Main"
import Score from "../../components/assessment/Score"
import Controls from "../../components/assessment/Controls"
import { QuestionContext } from "@/utils/QustionContext"
import { useRouter } from "next/router"
import { UserContext } from "@/utils/UserContext"
import { RouterContext } from "@/utils/RouterContext"

const Index = () => {
  const { push } = useRouter()
  const { setRouter } = useContext(RouterContext)
  const {
    getAssessment,
    setAssessment,
    getTotalQuestions,
    getQuestions: question,
    fetchQuestions,
    saveAnswerOnNext,
    saveCurrentAnswer
  } = useContext(QuestionContext)
  const { getUser } = useContext(UserContext)
  const [currentQuestionId, setCurrentQuestionId] = useState(null)

  useEffect(() => {
    if (!getUser.uuid) {
      setRouter("getstarted")
    }
  }, [])

  useEffect(() => {
    const ass = getAssessment()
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

  useEffect(() => {
    const answers = getAssessment().answers
    if (Object.keys(answers).length === getTotalQuestions) {
      setRouter("congratulations")
    }
  }, [getAssessment, getTotalQuestions])

  const handleInstantNextQuestion = async ({ targetQuestionUuid, answer, value }) => {
    const targetIndex = question.findIndex((q) => q.uuid === targetQuestionUuid);
    if (targetIndex === -1) {
      console.error("Invalid target question UUID");
      return;
    }

    // Save the answer with or without a value
    if (answer) {
      if (value !== undefined && value !== null) {

        await saveAnswerOnNext(
          {
            questionUuid: targetQuestionUuid,
            optionUuid: answer,
            userUuid: getUser.uuid,
          },
          value
        );
      } else {
         saveCurrentAnswer({
          optionUuid: answer,
          questionUuid: targetQuestionUuid,
        },false)

        await saveAnswerOnNext({
          questionUuid: targetQuestionUuid,
          optionUuid: answer,
          userUuid: getUser.uuid,
        });
      }
    }
    const currentIndex = question.findIndex(
      (q) => q.uuid === currentQuestionId
    )

    if (currentIndex === question.length - 1) {
      setRouter("congratulations")
      return
    }
    let nextIndex =
      currentIndex + 1 < question.length ? currentIndex + 1 : currentIndex

    if (
      question[currentIndex].questionSequence === 1 &&
      answer ===
        question[currentIndex]?.questionOptions[1]?.uuid
    ) {
      nextIndex =
        currentIndex + 1 < question.length ? currentIndex + 3 : currentIndex
    }
    if (
      question[currentIndex].questionSequence === 4 &&
      answer ===
        question[currentIndex]?.questionOptions[1]?.uuid
    ) {
      nextIndex =
        currentIndex + 1 < question.length ? currentIndex + 3 : currentIndex
    }
    if (
      question[currentIndex].questionSequence === 13 &&
      answer ===
        question[currentIndex]?.questionOptions[1]?.uuid
    ) {
      nextIndex =
        currentIndex + 1 < question.length ? currentIndex + 2 : currentIndex
    }
    let nextQuestion = question[nextIndex]
    let nextQuestionId = nextQuestion.uuid
    setAssessment({
      ...getAssessment(),
      onGoing: true,
      progress: nextQuestionId
    })

    setCurrentQuestionId(nextQuestionId)
  };



  const handleNextQuestion = async () => {
    if (getAssessment().answers[currentQuestionId]) {
      const currentIndex = question.findIndex(
        (q) => q.uuid === currentQuestionId
      )
      if (
        question[currentIndex].type === NUMBER ||
        question[currentIndex].type === CURRENCY ||
        question[currentIndex].type === PERCENTAGE
      ) {
        if (
          getAssessment().values?.[currentQuestionId] < 0 ||
          !getAssessment().values?.[currentQuestionId]
        ) {
          return
        }
        if (!Number(getAssessment().values?.[currentQuestionId])) {
          return
        }
        await saveAnswerOnNext(
          {
            questionUuid: currentQuestionId,
            optionUuid: getAssessment().answers[currentQuestionId],
            userUuid: getUser.uuid
          },
          getAssessment().values?.[currentQuestionId]
        )
      } else {
        await saveAnswerOnNext({
          questionUuid: currentQuestionId,
          optionUuid: getAssessment().answers[currentQuestionId],
          userUuid: getUser.uuid
        })
      }
      if (currentIndex === question.length - 1) {
        setRouter("congratulations")
        return
      }
      let nextIndex =
        currentIndex + 1 < question.length ? currentIndex + 1 : currentIndex

      if (
        question[currentIndex].questionSequence === 1 &&
        getAssessment().answers[currentQuestionId] ===
          question[currentIndex]?.questionOptions[1]?.uuid
      ) {
        nextIndex =
          currentIndex + 1 < question.length ? currentIndex + 3 : currentIndex
      }
      if (
        question[currentIndex].questionSequence === 4 &&
        getAssessment().answers[currentQuestionId] ===
          question[currentIndex]?.questionOptions[1]?.uuid
      ) {
        nextIndex =
          currentIndex + 1 < question.length ? currentIndex + 3 : currentIndex
      }
      if (
        question[currentIndex].questionSequence === 13 &&
        getAssessment().answers[currentQuestionId] ===
          question[currentIndex]?.questionOptions[1]?.uuid
      ) {
        nextIndex =
          currentIndex + 1 < question.length ? currentIndex + 2 : currentIndex
      }
      let nextQuestion = question[nextIndex]
      let nextQuestionId = nextQuestion.uuid
      setAssessment({
        ...getAssessment(),
        onGoing: true,
        progress: nextQuestionId
      })

      setCurrentQuestionId(nextQuestionId)
    }
  }





  const handlePreviousQuestion = () => {
    const currentIndex = question.findIndex((q) => q.uuid === currentQuestionId)

    // Start by assuming the previous index is one step back
    let previousIndex = currentIndex - 1

    // Check for question skipping logic based on selected answers
    // If question 4's first option is selected, skip back 3 questions (skipping 2 and 3)
    if (
      question[currentIndex].questionSequence === 4 &&
      getAssessment().answers[question[currentIndex - 3]?.uuid] ===
        question[currentIndex - 3]?.questionOptions[1]?.uuid
    ) {
      previousIndex = currentIndex - 3 // Skip back 3 questions
    }
    // If question 7's first option is selected, skip back 3 questions (skipping 5 and 6)
    else if (
      question[currentIndex].questionSequence === 7 &&
      getAssessment().answers[question[currentIndex - 3]?.uuid] ===
        question[currentIndex - 3]?.questionOptions[1]?.uuid
    ) {
      previousIndex = currentIndex - 3 // Skip back 3 questions
    }
    // If question 15's first option is selected, skip back 2 questions (skipping 14)
    else if (
      question[currentIndex].questionSequence === 15 &&
      getAssessment().answers[question[currentIndex - 2]?.uuid] ===
        question[currentIndex - 2]?.questionOptions[1]?.uuid
    ) {
      previousIndex = currentIndex - 2 // Skip back 2 questions
    }
    // If question 1's first option is selected, skip back 3 questions (skipping 2 and 3)
    else if (
      question[currentIndex].questionSequence === 1 &&
      getAssessment().answers[question[currentIndex - 3]?.uuid] ===
        question[currentIndex - 3]?.questionOptions[0]?.uuid
    ) {
      previousIndex = currentIndex - 3 // Skip back 3 questions
    }

    // Ensure the index doesn't go below 0 (prevent out-of-bounds access)
    previousIndex = previousIndex >= 0 ? previousIndex : 0

    const previousQuestionId = question[previousIndex].uuid

    // Update the assessment with the new progress and set the current question to the previous one
    setAssessment({
      ...getAssessment(),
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
    <div className="assessment-container flex-col align-center bg-blue-001">
      <div className="logo-container pointer" onClick={() => push("/")}>
        <Image src={logo} className="logo-image" alt="logo" />
      </div>
      <div className="assessment-main-wrapper flex justify-center relative w-full h-full">
        {currentQuestion ? (
          <>
            <Main
              question={currentQuestion}
              index={
                question.findIndex((q) => q.uuid === currentQuestionId) + 1
              }
              totalQuestions={getTotalQuestions}
              onNext={(data)=>handleInstantNextQuestion(data)}
            />
            <Score />
            <Score width={`${progressPercent}%`} bgColor="#CCE5FF" />
            <Controls
              onNext={handleNextQuestion}
              onPrevious={handlePreviousQuestion}
              index={question?.findIndex((q) => q?.uuid === currentQuestionId)}
              lastIndex={question?.length}
            />
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  )
}

export default Index
