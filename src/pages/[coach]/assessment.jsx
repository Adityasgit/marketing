import AssessmentPage from "@/components/assessment/index"
import ContinuePage from "@/components/continue/Continue"
import CongratulationsPage from "@/components/congratulations/Main"
import CongratulationsFinishPage from "@/components/congratulations/Finish"
import GetStartedPage from "@/components/getstarted/UserInfo"

import { useContext, useEffect } from "react"
import { RouterContext } from "@/utils/RouterContext"
import { UserContext } from "@/utils/UserContext"
import { useRouter } from "next/router"
// import axios from "axios";

function Assessment() {
  const { query, push } = useRouter()
  const r = useRouter()
  const { router } = useContext(RouterContext)
  const { validateCoach } = useContext(UserContext)
  const coach = query.coach

  useEffect(() => {
    if (!r.isReady) return
    if (coach) {
      validateCoach(coach).then((co) => {
        if (!co) {
          push("/")
        }
      })
    }
  }, [coach, r])

  useEffect(() => {
    if (
      ![
        "assessment",
        "continue",
        "getstarted",
        "congratulations",
        "congratulations/finish"
      ].includes(router)
    ) {
      push("/")
    }
  }, [router, push])

  if (!coach) return <div>...</div>

  switch (router) {
    case "assessment":
      return <AssessmentPage />
    case "continue":
      return <ContinuePage />
    case "getstarted":
      return <GetStartedPage coach={coach} />
    case "congratulations":
      return <CongratulationsPage />
    case "congratulations/finish":
      return <CongratulationsFinishPage coach={coach} />
    default:
      return null
  }
}

export default Assessment
