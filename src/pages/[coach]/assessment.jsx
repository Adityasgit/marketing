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
// import axios from "axios";

const Assessment = () => {
  const { query, push } = useRouter();
  const { router } = useContext(RouterContext);
  const { validateCoach } = useContext(UserContext);

  // Get coach from query
  const coach = query.coach;

  useEffect(() => {
    console.log(coach);
    if (coach) {
      validateCoach(coach).then((co) => {
        if (!co) {
          push("/");
        }
      });
    }
  }, [coach]);

  useEffect(() => {
    // Check if router value is valid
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

  if (!coach) return <div>...</div>; // Handle undefined coach case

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

export default Assessment;

// export async function getStaticPaths() {
//   const coaches = await fetchAllCoaches();

//   const paths = coaches.map((coach) => ({
//     params: { coach: `${coach.firstName}-${coach.lastName}` },
//   }));

//   return { paths, fallback: false };
// }

// export async function getStaticProps({ params }) {
//   // Fetching `coach` from params
//   const coach = params.coach;

//   return {
//     props: {
//       coach,
//     },
//   };
// }

// const fetchAllCoaches = async () => {
//   try {
//     const { data } = await axios.get(
//       `${process.env.NEXT_PUBLIC_API_BASE_URL}/custom-report/business-coach/list`
//     );
//     return data.list;
//   } catch (error) {
//     return [];
//   }
// };
