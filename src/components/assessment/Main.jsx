import Range from "./OptionTypes/Range"
import Number from "./OptionTypes/Number"
import Binary from "./OptionTypes/Binary"
export const BINARY = "BINARY"
export const NUMBER = "NUMBER"
export const RANGE = "RANGE"
export const PERCENTAGE = "PERCENTAGE"
export const CURRENCY = "CURRENCY"

const Main = ({ question, totalQuestions, index, onNext }) => {
  console.log(question)
  return (
    <div className="assessment-main-container flex-col justify-center align-center w-40">
      <h5 className="italic">
        Question {index} of {totalQuestions}
      </h5>
      <h4>{question.question}</h4>
      {question.type === BINARY && (
        <div>
          <Binary
            onSelect={onNext}
            questionId={question.uuid}
            options={question.questionOptions}
          />
        </div>
      )}
      {question.type === NUMBER && (
        <div>
          <Number
            onSelect={onNext}
            options={question.questionOptions}
            questionId={question.uuid}
          />
        </div>
      )}
      {question.type === RANGE && (
        <div className="range-container">
          <Range
            onSelect={onNext}
            questionId={question.uuid}
            options={question.questionOptions}
          />
        </div>
      )}
      {question.type === PERCENTAGE && (
        <div className="range-container">
          <Number
            onSelect={onNext}
            type={PERCENTAGE}
            questionId={question.uuid}
            options={question.questionOptions}
          />
        </div>
      )}
      {question.type === CURRENCY && (
        <div className="range-container">
          <Number
            onSelect={onNext}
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
