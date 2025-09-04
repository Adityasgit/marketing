import axios from "axios";
import React, { useState, createContext, useContext, useEffect } from "react";
import { QuestionContext } from "./QustionContext"; // fix the spelling if it's a typo

export const UserContext = createContext();

const UserContextProvider = ({ children }) => {
  const { setquestions, setTotalQuestions } = useContext(QuestionContext);

  const LOCAL_STORAGE_KEY = "user";

  const getUserFromStorage = () => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem(LOCAL_STORAGE_KEY);
      return storedUser ? JSON.parse(storedUser) : {};
    }
    return {};
  };

  const [getUser, setUserinfo] = useState(getUserFromStorage);
  const [coach, setCoach] = useState({});

  const setUserInfo = (val) => {
    setUserinfo(val);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(val));
  };

  const deleteUser = () => {
    setUserinfo({});
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  const validateCoach = async (coach) => {
    try {
      const { data } = await axios.get(
        process.env.NEXT_PUBLIC_API_BASE_URL +
          `/marketing-custom-report/business-coach?businessCoachName=${coach}`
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
      process.env.NEXT_PUBLIC_API_BASE_URL + "/marketing-user",
      val
    );

    if (data?.questions?.list) {
      setquestions(data.questions.list);
      setTotalQuestions(data.questions.list.length || 0);
    }

    if (data?.user) {
      setUserInfo(data.user);
    }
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
