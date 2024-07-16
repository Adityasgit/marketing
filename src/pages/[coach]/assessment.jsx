"use client";
import AssessmentPage from "@/components/assessment/index";
import ContinuePage from "@/components/continue/Continue";
import CongratulationsPage from "@/components/congratulations/Main";
import CongratulationsFinishPage from "@/components/congratulations/Finish";
import GetStartedPage from "@/components/getstarted/UserInfo";

import { useContext, useEffect } from "react";
import { RouterContext } from "@/utils/RouterContext";
import { UserContext } from "@/utils/UserContext";
import { useRouter } from "next/router";

import axios from "axios";

const Index = () => {
  const { push, query } = useRouter();
  const { coach } = query;
  const { router } = useContext(RouterContext);
  const { validateCoach } = useContext(UserContext);

  useEffect(() => {
    if (coach) {
      validateCoach(coach).then((co) => {
        if (!co) {
          push("/");
        }
      });
    }
  }, [coach]);

  useEffect(() => {
    if (
      ![
        "assessment",
        "continue",
        "getstarted",
        "congratulations",
        "congratulations/finish",
      ].includes(router)
    ) {
      push("/");
    }
  }, [router, push]);

  switch (router) {
    case "assessment":
      return <AssessmentPage />;
    case "continue":
      return <ContinuePage />;
    case "getstarted":
      return <GetStartedPage />;
    case "congratulations":
      return <CongratulationsPage />;
    case "congratulations/finish":
      return <CongratulationsFinishPage coach={coach} />;
    default:
      return null;
  }
};

export default Index;

export async function getStaticPaths() {
  const coaches = await fetchAllCoaches();

  // Generate the paths for each coach
  const paths = coaches.map((coach) => ({
    params: { coach: `${coach.firstName}-${coach.lastName}` },
  }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  // Fetch data based on the dynamic route
  const coach = params.coach;

  return {
    props: {
      coach,
    },
  };
}

const fetchAllCoaches = async () => {
  try {
    const { data } = await axios.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/custom-report/business-coach/list`
    );
    return data.list;
  } catch (error) {
    console.error("Failed to fetch coaches:", error);
    return [];
  }
};
