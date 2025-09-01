import axios from "axios";
import React, { useState, createContext, useContext, useEffect } from "react";
import { useCookies } from "react-cookie";

export const QuestionContext = createContext();
const QuestionContextProvider = ({ children }) => {
  const [cookies, setCookie, removeCookie] = useCookies(["assessment", "user"]);

  const initialState = cookies?.assessment || {
    onGoing: false,
    progress: null,
    answers: {},
  };
  const [assessment, setAssessmentState] = useState(initialState);

  const handleSetCookie = (value) => {
    setCookie("assessment", value);
  };

  const handleRemoveCookie = () => {
    removeCookie("assessment");
  };

  useEffect(() => {
    handleSetCookie(assessment);
  }, [assessment]);

  const [getTotalQuestions, setTotalQuestions] = useState(false);
  const [getQuestions, setquestions] = useState([]);

  const setAssessment = (newAssessment) => {
    setAssessmentState((p) => ({ ...p, ...newAssessment }));
  };

  const removeAssessment = async () => {
    handleRemoveCookie();
    setAssessment({
      onGoing: false,
      progress: null,
      answers: {},
      values: {},
    });
  };

  const fetchReport = async (coach) => {
    const { data } = await axios.post(
      process.env.NEXT_PUBLIC_API_BASE_URL + "/marketing-custom-report",
      { userUuid: cookies["user"].uuid, businessCouch: coach }
    );
    return data.customReportPdfPath;
  };
  const saveCurrentAnswer = async (
    { questionUuid, optionUuid },
    value = false
  ) => {
    const answers = assessment.answers || {};
    const values = assessment.values || {};

    // Build updated answers and values
    const updatedAnswers = { ...answers, [questionUuid]: optionUuid };
    const updatedValues = value ? { ...values, [questionUuid]: value } : values;

    // Update the assessment state and cookies
    const updatedAssessment = {
      ...assessment,
      answers: updatedAnswers,
      values: updatedValues,
    };
    setAssessment(updatedAssessment);
  };

  const saveAnswerApi = async (
    { answers, questionUuid, optionUuid, userUuid = cookies["user"].uuid },
    value = false
  ) => {
    let body = { questionUuid, optionUuid, userUuid };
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
    return;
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
