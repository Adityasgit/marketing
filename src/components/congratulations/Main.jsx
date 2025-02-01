import Score from "@/components/assessment/Score"
import Image from "next/image"
import React, { useContext, useEffect } from "react"
import logo from "../../../assets/svg/logo-white.svg"
import CustomButton from "@/shared/customButton"
import { useRouter } from "next/router"
import { UserContext } from "@/utils/UserContext"
import { RouterContext } from "@/utils/RouterContext"
import { QuestionContext } from "@/utils/QustionContext"
import { Spinner } from "react-bootstrap"

const Index = ({ coach }) => {
  const { push } = useRouter()
  const { setRouter } = useContext(RouterContext)
  const { getUser } = useContext(UserContext)
  const { fetchReport, removeAssessment } = useContext(QuestionContext)
  const [loading, setLoading] = React.useState(false)

  console.log(coach)

  useEffect(() => {
    if (!getUser.uuid) {
      setRouter("getstarted")
    }
  }, [])

  return (
    <div className="congratulations-container flex-col align-center">
      <div className="logo-container pointer" onClick={() => push("/")}>
        <Image className="logo-image" src={logo} alt="logo" />
      </div>
      <div className="congratulations-main-wrapper flex justify-center relative w-full h-full">
        <div className="congratulations-main-container flex-col align-center w-40">
          <h3 className="lora-medium yellow-C09">Congratulation!</h3>
          <p className="generalSans-regular">
            You&#39;ve finished the Your Business Score Assessment powered by
            SCORE.
            <br /> Click below to save your assessment and get your results.


          </p>
          <div className="button-container flex-col w-full">
            <div className="button-wrapper">
              <CustomButton
                disabled={loading}
                onClick={async () => {
                  setLoading(true)
                  await fetchReport(coach || "sanjay-wadhwa")
                  setRouter("congratulations/finish")
                  setLoading(false)
                }}
                className="custom-button"
              >
                {loading ? <Spinner size="sm"/> :"FINISH"}
              </CustomButton>
            </div>
          </div>
        </div>
        <Score width={`${100}%`} bgColor="#C09B30" />
      </div>
    </div>
  )
}

export default Index
