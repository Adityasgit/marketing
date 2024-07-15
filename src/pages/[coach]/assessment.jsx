"use client";
import AssessmentPage from "@/components/assessment/index";
import ContinuePage from "@/components/continue/Continue";
import CongratulationsPage from "@/components/congratulations/Main";
import CongratulationsFinishPage from "@/components/congratulations/Finish";
import GetStartedPage from "@/components/getstarted/UserInfo";

import { useContext, useEffect, useState } from "react";
import { RouterContext } from "@/utils/RouterContext";
import { UserContext } from "@/utils/UserContext";
import { useRouter } from "next/router";
const Index = () => {
  const { push, query } = useRouter();
  const { router } = useContext(RouterContext);
  const { validateCoach } = useContext(UserContext);
  useEffect(() => {
    if (query.coach)
      validateCoach(query.coach).then((co) => {
        if (!co) {
          push("/");
        }
      });
  }, [query]);
  switch (router) {
    case "assessment":
      return <AssessmentPage></AssessmentPage>;
    case "continue":
      return <ContinuePage></ContinuePage>;
    case "getstarted":
      return <GetStartedPage></GetStartedPage>;
    case "congratulations":
      return <CongratulationsPage></CongratulationsPage>;
    case "congratulations/finish":
      return (
        <CongratulationsFinishPage
          coach={query.coach}
        ></CongratulationsFinishPage>
      );
    default:
      <CongratulationsFinishPage></CongratulationsFinishPage>;
  }
};

export default Index;
