import Image from "next/image";
import React, { useContext, useEffect, useState } from "react";
import logo from "../../../assets/svg/logo-white.svg";
import Main from "../../components/assessment/Main";
import Score from "../../components/assessment/Score";
import Controls from "../../components/assessment/Controls";
import { QuestionContext } from "@/utils/QustionContext";
import { useRouter } from "next/router";

const question = {
  count: 3,
  list: [
    {
      id: 46,
      uuid: "0d82436a-39fd-11ef-86d5-28cdc4b1439b",
      createdAt: 1720092294635000,
      createdBy: null,
      updatedAt: null,
      updatedBy: null,
      deletedAt: null,
      question:
        "On a scale of 1-5 how often do you make necessary adjustments to your action plans based on review outcomes?",
      type: "range",
      questionCategoryId: 5,
      questionOptions: [
        {
          label: "1",
          value: "1",
        },
        {
          label: "2",
          value: "2",
        },
        {
          label: "3",
          value: "3",
        },
        {
          label: "4",
          value: "4",
        },
        {
          label: "5",
          value: "5",
        },
      ],
      questionCategory: {
        id: 5,
        uuid: "9722e53c-39f8-11ef-86d5-28cdc4b1439b",
        createdAt: 1720092294635000,
        createdBy: null,
        updatedAt: null,
        updatedBy: null,
        deletedAt: null,
        categoryName: "Execution",
        code: "EXECUTION",
        highScoreRange: "",
        midScoreRange: "",
        lowScoreRange: "",
        highScorePdfPath: "",
        midScorePdfPath: "",
        lowScorePdfPath: "",
      },
    },
    {
      id: 45,
      uuid: "0d8242a0-39fd-11ef-86d5-28cdc4b1439b",
      createdAt: 1720092294635000,
      createdBy: null,
      updatedAt: null,
      updatedBy: null,
      deletedAt: null,
      question: "Do you periodically review the progress of your action plans?",
      type: "binary",
      questionCategoryId: 5,
      questionOptions: [
        {
          label: "Yes",
          value: "true",
        },
        {
          label: "No",
          value: "false",
        },
      ],
      questionCategory: {
        id: 5,
        uuid: "9722e53c-39f8-11ef-86d5-28cdc4b1439b",
        createdAt: 1720092294635000,
        createdBy: null,
        updatedAt: null,
        updatedBy: null,
        deletedAt: null,
        categoryName: "Execution",
        code: "EXECUTION",
        highScoreRange: "",
        midScoreRange: "",
        lowScoreRange: "",
        highScorePdfPath: "",
        midScorePdfPath: "",
        lowScorePdfPath: "",
      },
    },
    {
      id: 44,
      uuid: "0d82307e-39fd-11ef-86d5-28cdc4b1439b",
      createdAt: 1720092294635000,
      createdBy: null,
      updatedAt: null,
      updatedBy: null,
      deletedAt: null,
      question:
        "Do you regularly create detailed action plans to achieve your business goals?",
      type: "binary",
      questionCategoryId: 5,
      questionCategory: {
        id: 5,
        uuid: "9722e53c-39f8-11ef-86d5-28cdc4b1439b",
        createdAt: 1720092294635000,
        createdBy: null,
        updatedAt: null,
        updatedBy: null,
        deletedAt: null,
        categoryName: "Execution",
        code: "EXECUTION",
        highScoreRange: "",
        midScoreRange: "",
        lowScoreRange: "",
        highScorePdfPath: "",
        midScorePdfPath: "",
        lowScorePdfPath: "",
      },
    },
  ],
};

const Index = () => {
  const router = useRouter();
  const { getAssessment, setAssessment, totalQuestions, setTotalQuestions } =
    useContext(QuestionContext);
  const [currentQuestionId, setCurrentQuestionId] = useState(null);
  const [answers, setAnswers] = useState(getAssessment().answers);

  useEffect(() => {
    setTotalQuestions(question.count);
    const ass = getAssessment();
    if (ass && ass.onGoing) {
      router.push("/continue");
    }
    if (ass && ass.progress) {
      setCurrentQuestionId(ass.progress);
    } else {
      setCurrentQuestionId(question.list[0].id); // Start with the first question
    }
  }, []);

  useEffect(() => {
    const answers = getAssessment().answers;
    console.log(answers);
    if (Object.keys(answers).length === totalQuestions) {
      router.push("/congratulations");
    }
  }, [getAssessment, totalQuestions, router]);

  const handleNextQuestion = () => {
    const currentIndex = question.list.findIndex(
      (q) => q.id === currentQuestionId
    );
    const nextIndex =
      currentIndex + 1 < question.list.length ? currentIndex + 1 : currentIndex;
    const nextQuestion = question.list[nextIndex];
    const nextQuestionId = nextQuestion.id;

    // Save current answer before progressing
    const updatedAnswers = { ...answers, [currentQuestionId]: null }; // Replace null with actual answer logic
    setAnswers(updatedAnswers);

    // Update assessment state with progress and answers
    setAssessment({
      ...getAssessment(),
      onGoing: true, // Set onGoing to true when starting or continuing assessment
      progress: nextQuestionId,
      answers: updatedAnswers,
    });

    // Move to next question
    setCurrentQuestionId(nextQuestionId);
  };

  const handlePreviousQuestion = () => {
    const currentIndex = question.list.findIndex(
      (q) => q.id === currentQuestionId
    );
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : 0;
    const previousQuestionId = question.list[previousIndex].id;

    // Save current answer before moving to previous question
    const updatedAnswers = { ...answers, [currentQuestionId]: null }; // Replace null with actual answer logic
    setAnswers(updatedAnswers);

    // Update assessment state with progress and answers
    setAssessment({
      ...getAssessment(),
      onGoing: true, // Set onGoing to true when starting or continuing assessment
      progress: previousQuestionId,
      answers: updatedAnswers,
    });

    // Move to previous question
    setCurrentQuestionId(previousQuestionId);
  };

  const progressPercent =
    ((question.list.findIndex((q) => q.id === currentQuestionId) + 1) /
      totalQuestions) *
    100; // Calculate progress percentage
  const currentQuestion = question.list.find((q) => q.id === currentQuestionId);

  return (
    <div className="assessment-container flex-col align-center bg-blue-001 ">
      <div style={{ padding: "2rem" }}>
        <Image src={logo} alt="logo" />
      </div>
      <div className="assessment-main-wrapper flex justify-center relative w-full h-full">
        {currentQuestion && (
          <Main
            question={currentQuestion}
            index={
              question.list.findIndex((q) => q.id === currentQuestionId) + 1
            }
            totalQuestions={totalQuestions}
          />
        )}
        <Score />
        <Score width={`${progressPercent}%`} bgColor="#CCE5FF" />
        <Controls
          onNext={handleNextQuestion}
          onPrevious={handlePreviousQuestion}
        />
      </div>
    </div>
  );
};

export default Index;
