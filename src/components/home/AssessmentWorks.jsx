import React, { useEffect, useRef } from "react"
import vid from "../../../assets/videos/video.mp4"
import CustomButton from "@/shared/customButton"
import Reveal from "@/shared/Reveal"
import Player from "@vimeo/player"
import { useRouter } from "next/router"
const AssessmentWorks = () => {
  const router = useRouter()
  const playerRef = useRef(null)

  useEffect(() => {
    const width = window.innerWidth
    const player = new Player(playerRef.current, {
      id: 1045608367,
      width: width < 768 ? width - 80  : width - 144 - 144,
      loop: true,
      autoplay: true,
      muted: true,
      controls: true, // Show player controls
      title: false, // Hide video title
      byline: false, // Hide author's name/byline
      portrait: false // Hide author's profile picture
    })

    return () => {
      player.destroy()
    }
  }, [])

  return (
    <div className="bg-blue-001 white flex-col align-center assessment-works-container">
      <Reveal>
        <h2 className="assessment-heading">How the Assessment Works</h2>
      </Reveal>
      <div
        className="assessment-video"
        ref={playerRef}
        style={{
          display: "flex",
          justifyContent: "center",
          borderRadius: "10px",
          overflow: "hidden"
        }}
      >
        {/* <video
          style={{ width: "100%", borderRadius: "8px" }}
          autoPlay
          loop
          muted
        >
          <source src={vid} type="video/mp4" />
        </video> */}
      </div>
      <div className="assessment-button">
        <CustomButton
          onClick={() => router.push("/assessment")}
          className={"bg-transparent border-yellow-C09 yellow-C09"}
        >
          TAKE ASSESSMENT NOW
        </CustomButton>
      </div>
    </div>
  )
}

export default AssessmentWorks
