"use client";
import Image from "next/image";
import React, { useContext, useEffect, useState } from "react";
import logo from "../../../assets/svg/logo-white.svg";
import Main from "../../components/assessment/Main";
import Score from "../../components/assessment/Score";
import Controls from "../../components/assessment/Controls";
import { QuestionContext } from "@/utils/QustionContext";
import { useRouter } from "next/router";
import { UserContext } from "@/utils/UserContext";
import { RouterContext } from "@/utils/RouterContext";

const Index = () => {
  const { push } = useRouter();
  const { setRouter } = useContext(RouterContext);
  const {
    getAssessment,
    setAssessment,
    getTotalQuestions,
    getQuestions: question,
    fetchQuestions,
    saveAnswerOnNext,
  } = useContext(QuestionContext);
  const { getUser } = useContext(UserContext);
  const [currentQuestionId, setCurrentQuestionId] = useState(null);

  useEffect(() => {
    if (!getUser.uuid) {
      setRouter("getstarted");
    }
  }, []);

  useEffect(() => {
    const ass = getAssessment();
    if (ass && ass.progress) {
      setCurrentQuestionId(ass.progress);
    } else {
      setCurrentQuestionId(question?.[0]?.uuid); // Start with the first question
    }
  }, [question, getAssessment]);
  useEffect(() => {
    if (question.length > 1) return;
    const fetch = async () => {
      await fetchQuestions();
    };
    fetch();
  }, [question]);

  useEffect(() => {
    const answers = getAssessment().answers;
    if (Object.keys(answers).length === getTotalQuestions) {
      setRouter("congratulations");
    }
  }, [getAssessment, getTotalQuestions]);

  const handleNextQuestion = async () => {
    if (getAssessment().answers[currentQuestionId]) {
      const currentIndex = question.findIndex(
        (q) => q.uuid === currentQuestionId
      );
      if (question[currentIndex].type === "NUMBER") {
        if (
          getAssessment().values?.[currentQuestionId] < 0 ||
          !getAssessment().values?.[currentQuestionId]
        ) {
          return;
        }
        if (!Number(getAssessment().values?.[currentQuestionId])) {
          return;
        }
        await saveAnswerOnNext(
          {
            questionUuid: currentQuestionId,
            optionUuid: getAssessment().answers[currentQuestionId],
            userUuid: getUser.uuid,
          },
          getAssessment().values?.[currentQuestionId]
        );
      } else {
        await saveAnswerOnNext({
          questionUuid: currentQuestionId,
          optionUuid: getAssessment().answers[currentQuestionId],
          userUuid: getUser.uuid,
        });
      }

      const nextIndex =
        currentIndex + 1 < question.length ? currentIndex + 1 : currentIndex;
      const nextQuestion = question[nextIndex];
      const nextQuestionId = nextQuestion.uuid;
      // Update assessment state with progress and answers
      setAssessment({
        ...getAssessment(),
        onGoing: true, // Set onGoing to true when starting or continuing assessment
        progress: nextQuestionId,
      });

      // Move to next question
      setCurrentQuestionId(nextQuestionId);
    }
  };

  const handlePreviousQuestion = () => {
    const currentIndex = question.findIndex(
      (q) => q.uuid === currentQuestionId
    );
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : 0;
    const previousQuestionId = question[previousIndex].uuid;

    // Update assessment state with progress and answers
    setAssessment({
      ...getAssessment(),
      onGoing: true, // Set onGoing to true when starting or continuing assessment
      progress: previousQuestionId,
    });

    // Move to previous question
    setCurrentQuestionId(previousQuestionId);
  };

  const progressPercent =
    ((question.findIndex((q) => q.uuid === currentQuestionId) + 1) /
      getTotalQuestions) *
    100; // Calculate progress percentage
  const currentQuestion = question.find((q) => q.uuid === currentQuestionId);

  return (
    <div className="assessment-container flex-col align-center bg-blue-001 ">
      <div
        style={{ height: "6rem", width: "10rem" }}
        className="pointer"
        onClick={() => push("/")}
      >
        <Image
          src={logo}
          style={{ width: "100%", height: "100%" }}
          alt="logo"
        />
      </div>
      <div className="assessment-main-wrapper flex justify-center relative w-full h-full">
        {currentQuestion ? (
          <>
            {" "}
            <Main
              question={currentQuestion}
              index={
                question.findIndex((q) => q.uuid === currentQuestionId) + 1
              }
              totalQuestions={getTotalQuestions}
            />
            <Score />
            <Score width={`${progressPercent}%`} bgColor="#CCE5FF" />
            <Controls
              onNext={handleNextQuestion}
              onPrevious={handlePreviousQuestion}
              index={question?.findIndex((q) => q?.uuid === currentQuestionId)}
              lastIndex={question?.length}
            />{" "}
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default Index;
