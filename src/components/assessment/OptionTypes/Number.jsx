import React, { useContext, useEffect, useState } from "react"
import { useCookies } from "react-cookie"
import { QuestionContext } from "@/utils/QustionContext"
import { UserContext } from "@/utils/UserContext"
import { CURRENCY, PERCENTAGE } from "../Main"
import Form from "react-bootstrap/Form"
import InputGroup from "react-bootstrap/InputGroup"
const Numberd = ({ questionId, options, type, onSelect }) => {
  const [cookies] = useCookies(["assessment"])
  const [error, setError] = useState(false)
  const { saveCurrentAnswer } = useContext(QuestionContext)
  const { getUser } = useContext(UserContext)

  // Keep only numeric value in state
  const [numericValue, setNumericValue] = useState(
    cookies["assessment"]?.values?.[questionId] || ""
  )

  // Validate the numeric value
  useEffect(() => {
    if (numericValue === "") {
      setError(false)
      return
    }

    const value = parseFloat(numericValue)

    if (isNaN(value)) {
      setError("Only numeric values!")
      return
    }

    if (value < 0) {
      setError("Value should be positive!")
      return
    }

    if (type === PERCENTAGE && value > 100) {
      setError("Value should be less than or equal to 100!")
      return
    }

    setError(false)
  }, [numericValue, type])

  // Handle change logic to strip symbol
  const handleChange = (e) => {
    const rawValue = e.target.value
    saveCurrentAnswer(
      {
        questionUuid: questionId,
        userUuid: getUser.uuid,
        optionUuid: options[0].uuid
      },
      rawValue
    )
    setNumericValue(rawValue)
  }

  return (
    <div className="number-input-container flex-col">
      <InputGroup className="mb-3">
        {type === CURRENCY && (
          <InputGroup.Text id="basic-addon1">$</InputGroup.Text>
        )}
        <Form.Control
          placeholder={
            type === CURRENCY
              ? "Enter Amount"
              : type === PERCENTAGE
              ? "Enter Percentage"
              : "Enter a Number"
          }
          type="number"
          value={numericValue}
          onChange={handleChange}
          className="number-input"
        />
        {type === PERCENTAGE && (
          <InputGroup.Text id="basic-addon1">%</InputGroup.Text>
        )}
      </InputGroup>
      {error && <div className="error-message">{error}</div>}
    </div>
  )
}

export default Numberd
