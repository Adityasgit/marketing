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
      <div>
        {question.type === "binary" && (
          <Binary questionId={question.id} options={question.questionOptions} />
        )}
      </div>
      <div>
        {question.type === "number" && (
          <Number questionId={question.id} options={question.questionOptions} />
        )}
      </div>
      <div>
        {question.type === "range" && (
          <Range questionId={question.id} options={question.questionOptions} />
        )}
      </div>
    </div>
  );
};

export default Main;
