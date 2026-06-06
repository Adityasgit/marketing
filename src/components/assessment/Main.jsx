import Range from "./OptionTypes/Range"
import Number from "./OptionTypes/Number"
import Binary from "./OptionTypes/Binary"
import Table from "./OptionTypes/Table"
import CategoryGate from "./OptionTypes/CategoryGate"
import Controls from "./Controls"
import { CATEGORY_GATE } from "@/utils/categoryGate"

export const BINARY = "BINARY"
export const NUMBER = "NUMBER"
export const RANGE = "RANGE"
export const PERCENTAGE = "PERCENTAGE"
export const CURRENCY = "CURRENCY"
export const TABLE = "TABLE"
export { CATEGORY_GATE }

const Main = ({ question, totalQuestions, index, onNext, onPrevious, lastIndex, navigableIndex }) => {
  const questionType = question.type || TABLE

  return (
    <div className="assessment-main-container flex-col justify-center align-center w-40">
      {questionType !== CATEGORY_GATE && (
        <h5 className="italic">
          Question {index} of {totalQuestions}
        </h5>
      )}
      {questionType !== TABLE && (
        <h4>{question.question}</h4>
      )}
      {questionType === CATEGORY_GATE && (
        <div>
          <CategoryGate
            categoryKey={question.categoryKey}
            options={question.questionOptions}
            onNext={onNext}
          />
        </div>
      )}
      {questionType === BINARY && (
        <div>
          <Binary
            questionId={question.uuid}
            options={question.questionOptions}
            onNext={onNext}
          />
        </div>
      )}
      {questionType === NUMBER && (
        <div>
          <Number
            options={question.questionOptions}
            questionId={question.uuid}
          />
        </div>
      )}
      {questionType === RANGE && (
        <div className="range-container">
          <Range
            questionId={question.uuid}
            options={question.questionOptions}
            onNext={onNext}
          />
        </div>
      )}
      {questionType === PERCENTAGE && (
        <div className="range-container">
          <Number
            type={PERCENTAGE}
            questionId={question.uuid}
            options={question.questionOptions}
          />
        </div>
      )}
      {questionType === CURRENCY && (
        <div className="range-container">
          <Number
            type={CURRENCY}
            questionId={question.uuid}
            options={question.questionOptions}
          />
        </div>
      )}
      {questionType === TABLE && (
        <div className="range-container w-full">
          <Table
            data={question}
            onNext={onNext}
          />
        </div>
      )}
      <Controls
              onNext={() => onNext(false)}
              onPrevious={onPrevious}
              index={navigableIndex}
              lastIndex={lastIndex}
            />
    </div>
  )
}

export default Main
