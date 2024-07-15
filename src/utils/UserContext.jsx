"use client";
import axios from "axios";
import React, { useState, createContext, useContext } from "react";
import { useCookies } from "react-cookie";
import { QuestionContext } from "./QustionContext";

export const UserContext = createContext();
const UserContextProvider = ({ children }) => {
  const { setquestions, setTotalQuestions } = useContext(QuestionContext);
  const [cookies, setCookie, removeCookie] = useCookies("user");
  const [getUser, setUserinfo] = useState(cookies["user"] || {});
  const [coach, setCoach] = useState({});
  const setUserInfo = (val) => {
    setUserinfo(val);
    setCookie("user", val);
  };
  const validateCoach = async (coach) => {
    try {
      const { data } = await axios.get(
        process.env.NEXT_PUBLIC_API_BASE_URL +
          `/custom-report/business-coach?businessCoachName=${coach}`
      );
      if (data) {
        setCoach(data);
        return true;
      }
      return false;
    } catch (error) {
      return false;
    }
  };

  const saveUser = async (val) => {
    const { data } = await axios.post(
      process.env.NEXT_PUBLIC_API_BASE_URL + "/user",
      val
    );
    setquestions(data.questions.list);
    setTotalQuestions(data.questions.count);
    setUserInfo(data.user);
  };

  const deleteUser = () => {
    setUserInfo({});
    removeCookie("user");
  };
  return (
    <UserContext.Provider
      value={{ saveUser, deleteUser, getUser, setUserInfo, validateCoach }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserContextProvider;
