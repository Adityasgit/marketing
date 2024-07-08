"use client";
import React, { useState, createContext, useContext } from "react";
import { useCookies } from "react-cookie";

export const QuestionContext = createContext();

const QuestionContextProvider = ({ children }) => {
  const [cookies, setCookie, removeCookie] = useCookies(["assessment"]);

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
  const [totalQuestions, setTotalQuestions] = useState(false);

  const getAssessment = () => {
    return assessment;
  };

  const setAssessment = (newAssessment) => {
    setAssessmentState((prev) => {
      const updatedAssessment = { ...prev, ...newAssessment };
      handleSetCookie(updatedAssessment);
      return updatedAssessment;
    });
  };

  const removeAssessment = () => {
    handleRemoveCookie();
    setAssessment({
      onGoing: false,
      progress: null,
      answers: {},
    });
  };

  return (
    <QuestionContext.Provider
      value={{
        getAssessment,
        setAssessment,
        removeAssessment,
        totalQuestions,
        setTotalQuestions,
      }}
    >
      {children}
    </QuestionContext.Provider>
  );
};

export default QuestionContextProvider;
