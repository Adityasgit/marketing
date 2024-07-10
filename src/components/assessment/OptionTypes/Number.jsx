import CustomButton from "@/shared/customButton";
import { QuestionContext } from "@/utils/QustionContext";
import { UserContext } from "@/utils/UserContext";
import React, { useContext, useRef, useState } from "react";

const Number = ({ questionId }) => {
  const { saveCurrentAnswer } = useContext(QuestionContext);
  const { getUser } = useContext(UserContext);
  const [value, setValue] = useState(null);
  const input = useRef(null);
  return (
    <div className="flex-col">
      <input
        type="number"
        ref={input}
        style={{ padding: "10px 24px", borderRadius: "8px" }}
        placeholder="Enter a Number"
        onChange={(e) => setValue(e.target.value)}
      />
      <div style={{ margin: "2rem" }}>
        {" "}
        <CustomButton
          onClick={() => {
            input.current.disabled = true;
            saveCurrentAnswer(
              {
                questionUuid: questionId,
                userUuid: getUser.uuid,
                optionUuid: "",
              },
              value
            );
          }}
        >
          OK
        </CustomButton>
      </div>
    </div>
  );
};

export default Number;
