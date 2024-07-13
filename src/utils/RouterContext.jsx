"use client";

import React, { useState, createContext } from "react";

export const RouterContext = createContext();
const RouterContextProvider = ({ children }) => {
  const [router, setRouter] = useState("getstarted");
  return (
    <RouterContext.Provider value={{ router, setRouter }}>
      {children}
    </RouterContext.Provider>
  );
};

export default RouterContextProvider;
