import Range from "./OptionTypes/Range";
import Number from "./OptionTypes/Number";
import Binary from "./OptionTypes/Binary";

const Main = ({ question, totalQuestions, index }) => {
  return (
    <div className="assessment-main-container flex-col justify-center align-center w-40">
      <h5 style={{ fontStyle: "italic" }}>
        Question {index} of {totalQuestions}
      </h5>
      <h4>{question.question}</h4>
      {question.type === "BINARY" && (
        <div>
          <Binary
            questionId={question.uuid}
            options={question.questionOptions}
          />
        </div>
      )}
      {question.type === "NUMBER" && (
        <div>
          <Number
            options={question.questionOptions}
            questionId={question.uuid}
          />
        </div>
      )}
      {question.type === "RANGE" && (
        <div style={{ marginTop: "34px" }}>
          <Range
            questionId={question.uuid}
            options={question.questionOptions}
          />
        </div>
      )}
    </div>
  );
};

export default Main;
