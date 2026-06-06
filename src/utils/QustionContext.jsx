import axios from "axios";
import React, { useState, createContext } from "react";
import { normalizeQuestionList } from "./categoryGate";

export const QuestionContext = createContext();

const QuestionContextProvider = ({ children }) => {
  const LOCAL_STORAGE_KEY = "assessment";

  // Load initial assessment from localStorage
  const initialState = (() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      return stored
        ? { categoryGates: {}, ...JSON.parse(stored) }
        : {
        onGoing: false,
        progress: null,
        answers: {},
        values: {},
        categoryGates: {},
      };
    }
    return {
      onGoing: false,
      progress: null,
      answers: {},
      values: {},
      categoryGates: {},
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
      categoryGates: {},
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

  const saveCurrentAnswer = ({ questionUuid, optionUuid }, value = false) => {
    setAssessmentState(prevAssessment => {
      const updatedAnswers = { ...prevAssessment.answers, [questionUuid]: optionUuid };
      const updatedValues = value ? { ...prevAssessment.values, [questionUuid]: value } : prevAssessment.values;

      const updated = {
        ...prevAssessment,
        answers: updatedAnswers,
        values: updatedValues
      };

      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      return updated;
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

  const applyQuestionsList = (list) => {
    const normalized = normalizeQuestionList(list || []);
    setTotalQuestions(normalized.length);
    setquestions(normalized);
  };

  const fetchQuestions = async () => {
    const { data } = await axios.get(
      process.env.NEXT_PUBLIC_API_BASE_URL + "/marketing-question"
    );
    applyQuestionsList(data?.list);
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
        applyQuestionsList,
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
