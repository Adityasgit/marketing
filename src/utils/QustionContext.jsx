import axios from "axios";
import React, { useState, createContext, useContext } from "react";
import { useCookies } from "react-cookie";

export const QuestionContext = createContext();
const QuestionContextProvider = ({ children }) => {
  const [cookies, setCookie, removeCookie] = useCookies(["assessment", "user"]);

  const handleSetCookie = (value) => {
   setCookie("assessment", value);
  };

  const handleRemoveCookie = () => {
    removeCookie("assessment");
  };

  const initialState = cookies?.assessment || {
    onGoing: false,
    progress: null,
    answers: {},
  };

  const [assessment, setAssessmentState] = useState(initialState);
  const [getTotalQuestions, setTotalQuestions] = useState(false);
  const [getQuestions, setquestions] = useState([]);
  const getAssessment = () => {
    return assessment;
  };

  const setAssessment = (newAssessment) => {
    const updatedAssessment = { ...assessment, ...newAssessment };
     handleSetCookie(updatedAssessment);
    setAssessmentState((prev) => {
      const updatedAssessment = { ...prev, ...newAssessment };

      // Ensure all changes are saved in the cookie

      return updatedAssessment;
    });
  };


  const removeAssessment = async() => {
    handleRemoveCookie();
    setAssessment({
      onGoing: false,
      progress: null,
      answers: {},
      values: {},
    });
  };

  const fetchReport = async (coach = "default") => {
    const { data } = await axios.post(
      process.env.NEXT_PUBLIC_API_BASE_URL + "/custom-report",
      { userUuid: cookies["user"].uuid, businessCouch: coach }
    );
    return data.customReportPdfPath;
  };
  const saveCurrentAnswer = async ({ questionUuid, optionUuid }, value = false) => {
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

  const saveAnswerOnNext = async (
    { questionUuid, optionUuid, userUuid },
    value = false
  ) => {
    if (value) {
      await axios.post(process.env.NEXT_PUBLIC_API_BASE_URL + "/user/answer", {
        questionUuid,
        optionUuid,
        userUuid,
        value,
      });
    } else {
      await axios.post(process.env.NEXT_PUBLIC_API_BASE_URL + "/user/answer", {
        questionUuid,
        optionUuid,
        userUuid,
      });
    }
  };
  // api calls

  const fetchQuestions = async () => {
    const { data } = await axios.get(
      process.env.NEXT_PUBLIC_API_BASE_URL + "/question"
    );
    setTotalQuestions(data.count);
    setquestions(data.list);
    return;
  };
  return (
    <QuestionContext.Provider
      value={{
        getAssessment,
        setAssessment,
        removeAssessment,
        getTotalQuestions,
        setTotalQuestions,
        getQuestions,
        fetchQuestions,
        setquestions,
        saveCurrentAnswer,
        fetchReport,
        saveAnswerOnNext,
      }}
    >
      {children}
    </QuestionContext.Provider>
  );
};

export default QuestionContextProvider;
