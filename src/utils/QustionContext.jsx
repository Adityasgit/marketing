import axios from "axios";
import React, { useState, createContext, useContext, useEffect } from "react";

export const QuestionContext = createContext();

const QuestionContextProvider = ({ children }) => {
  const LOCAL_STORAGE_KEY = "assessment";

  // Load initial assessment from localStorage
  const initialState = (() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      return stored ? JSON.parse(stored) : {
        onGoing: false,
        progress: null,
        answers: {},
        values: {},
      };
    }
    return {
      onGoing: false,
      progress: null,
      answers: {},
      values: {},
    };
  })();

  const [assessment, setAssessmentState] = useState(initialState);
  console.log(assessment);

const setAssessment = (newAssessment) => {
  setAssessmentState((prevAssessment) => {
    const updated = { ...prevAssessment, ...newAssessment };
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  });
};



  const removeAssessment = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    const resetState = {
      onGoing: false,
      progress: null,
      answers: {},
      values: {},
    };
    setAssessmentState(resetState);
  };

  const [getTotalQuestions, setTotalQuestions] = useState(false);
  const [getQuestions, setquestions] = useState([]);

  const fetchReport = async (coach) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const { data } = await axios.post(
      process.env.NEXT_PUBLIC_API_BASE_URL + "/marketing-custom-report",
      { userUuid: user?.uuid, businessCouch: coach }
    );
    return data.customReportPdfPath;
  };

  const saveCurrentAnswer = async (
  { questionUuid, optionUuid },
  value = false
) => {
  const answers = assessment.answers || {};
  const values = assessment.values || {};

  const updatedAnswers = { ...answers, [questionUuid]: optionUuid };
  const updatedValues = value ? { ...values, [questionUuid]: value } : values;

  setAssessment({
    answers: updatedAnswers,
    values: updatedValues,
  });
};

  const saveAnswerApi = async (
    { answers, questionUuid, optionUuid, userUuid = null },
    value = false
  ) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const uuid = userUuid || user?.uuid;

    let body = { questionUuid, optionUuid, userUuid: uuid };

    if (value) {
      body.value = value;
      delete body.answers;
    }
    if (answers) {
      body.answers = Object.entries(answers).map(([key, value]) => ({
        questionUuid: key,
        optionUuid: value,
      }));
      delete body.value;
      delete body.optionUuid;
      delete body.questionUuid;
    }

    await axios.post(
      process.env.NEXT_PUBLIC_API_BASE_URL + "/marketing-user/answer",
      body
    );
  };

  const fetchQuestions = async () => {
    const { data } = await axios.get(
      process.env.NEXT_PUBLIC_API_BASE_URL + "/marketing-question"
    );
    setTotalQuestions(data?.list?.length || 0);
    setquestions(data.list);
  };

  return (
    <QuestionContext.Provider
      value={{
        getAssessment: assessment,
        setAssessment,
        removeAssessment,
        getTotalQuestions,
        setTotalQuestions,
        getQuestions,
        fetchQuestions,
        setquestions,
        saveCurrentAnswer,
        fetchReport,
        saveAnswerApi,
      }}
    >
      {children}
    </QuestionContext.Provider>
  );
};

export default QuestionContextProvider;
