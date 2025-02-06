import Range from "./OptionTypes/Range"
import Number from "./OptionTypes/Number"
import Binary from "./OptionTypes/Binary"
export const BINARY = "BINARY"
export const NUMBER = "NUMBER"
export const RANGE = "RANGE"
export const PERCENTAGE = "PERCENTAGE"
export const CURRENCY = "CURRENCY"

const Main = ({ question, totalQuestions, index, onNext }) => {
  return (
    <div className="assessment-main-container flex-col justify-center align-center w-40">
      <h5 className="italic">
        Question {index} of {totalQuestions}
      </h5>
      <h4>{question.question}</h4>
      {question.type === BINARY && (
        <div>
          <Binary
            questionId={question.uuid}
            options={question.questionOptions}
            onNext={onNext}
          />
        </div>
      )}
      {question.type === NUMBER && (
        <div>
          <Number
            options={question.questionOptions}
            questionId={question.uuid}
          />
        </div>
      )}
      {question.type === RANGE && (
        <div className="range-container">
          <Range
            questionId={question.uuid}
            options={question.questionOptions}
            onNext={onNext}
          />
        </div>
      )}
      {question.type === PERCENTAGE && (
        <div className="range-container">
          <Number
            type={PERCENTAGE}
            questionId={question.uuid}
            options={question.questionOptions}
          />
        </div>
      )}
      {question.type === CURRENCY && (
        <div className="range-container">
          <Number
            type={CURRENCY}
            questionId={question.uuid}
            options={question.questionOptions}
          />
        </div>
      )}
    </div>
  )
}

export default Main
