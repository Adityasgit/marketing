import { QuestionContext } from "@/utils/QustionContext";
import React, { use, useContext, useEffect, useState } from "react";
import { useCookies } from "react-cookie";

const Table = ({ data,onNext }) => {
  const name = data?.categoryName;
  const questions = data?.questions || [];
  const [selected, setSelected] = useState({});

  const { saveCurrentAnswer, getAssessment, saveAnswerApi } =
    useContext(QuestionContext);
  const [cookies] = useCookies(["assessment"]);

  useEffect(() => {
    setSelected(cookies["assessment"]?.answers[data.uuid] || {});
  }, [data.uuid]);

  console.log(questions.length);
  console.log(Object.keys(selected).length);

  return (
    <div className="w-full">
      <h5 className="lora-medium p-0 mb-5">{name}</h5>
      <div className="w-full">
        {questions.map((question, index) => {
          const qId = question?.uuid || index;
          return (
            <div key={qId} className="mb-4 d-flex justify-between">
              <h6 className="montserrat-medium text-left pe-2">
                {index + 1}. {question?.question}
              </h6>

              <div className="flex gap-4 ">
                {question?.questionOptions?.map((option, optIndex) => {
                  return (
                    <label
                      key={`answer-${qId}-${optIndex}`}
                      className="flex gap-2 align-center pointer cursor-pointer"
                    >
                      <input
                        type="radio"
                        name={`answer-${qId}`}
                        checked={selected[qId] === option.uuid}
                        value={option.uuid}
                        className="cursor-pointer pointer"
                        id={`answer-${qId}-${optIndex}`}
                        onChange={async (e) => {
                          const isChecked = e.target.checked;
                          const value = e.target.value;

                          setSelected({ ...selected, [qId]: value });
                          await saveCurrentAnswer({
                            questionUuid: data.uuid,
                            optionUuid: { ...selected, [qId]: value },
                          });

                          if (
                            questions?.length <= (Object.keys(selected).length+1)
                          ) {
                             saveAnswerApi({
                              questionUuid: data.uuid,
                              answers: { ...selected, [qId]: value },
                            });
                            onNext(true);

                          }
                        }}
                      />
                      {option?.label}
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Table;
