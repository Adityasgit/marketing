import CustomButton from "@/shared/customButton";
import { QuestionContext } from "@/utils/QustionContext";
import { UserContext } from "@/utils/UserContext";
import React, { useContext, useEffect, useState } from "react";
import { useCookies } from "react-cookie";

const Binary = ({ options, questionId }) => {
  const { saveCurrentAnswer } = useContext(QuestionContext);
  const { getUser } = useContext(UserContext);
  const [cookies] = useCookies("assessment");
  const [selected, setSelected] = useState(
    cookies["assessment"]?.answers[questionId] || null
  );
  useEffect(() => {
    setSelected(cookies["assessment"]?.answers[questionId] || null);
  }, [questionId]);
  return (
    <div className="flex-col" style={{ gap: "1rem", minWidth: "8rem" }}>
      {options &&
        options.map((i, idx) => (
          <>
            {" "}
            <CustomButton
              key={idx}
              className={`${i.uuid === selected ? "bg-blue-001" : ""}`}
              onClick={() => {
                if (getUser.uuid) {
                  saveCurrentAnswer({
                    optionUuid: i.uuid,
                    questionUuid: questionId,
                    userUuid: getUser.uuid,
                  });
                }
                setSelected(i.uuid);
              }}
              style={
                i.uuid === selected
                  ? {
                      backgroundColor: "#023768",
                      color: "white",
                      minWidth: "14rem",
                    }
                  : { minWidth: "14rem" }
              }
            >
              {options?.[idx].label}
            </CustomButton>
          </>
        ))}
    </div>
  );
};

export default Binary;
