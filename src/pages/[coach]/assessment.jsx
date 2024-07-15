"use client";
import AssessmentPage from "@/components/assessment/index";
import ContinuePage from "@/components/continue/Continue";
import CongratulationsPage from "@/components/congratulations/Main";
import CongratulationsFinishPage from "@/components/congratulations/Finish";
import GetStartedPage from "@/components/getstarted/UserInfo";

import { useContext } from "react";
import { RouterContext } from "@/utils/RouterContext";
import { useRouter } from "next/router";
const Index = () => {
  const { push, query } = useRouter();
  const { router } = useContext(RouterContext);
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
      push("/");
  }
};

export default Index;
