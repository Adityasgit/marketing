import React from 'react'

const success = () => {
  return (
    <div className="success-page">

      <div className="thank-you-modal">
        <h2>Thank you for registering with us!</h2>
        <p>Check your inbox for your customized assessment link.</p>
        <button onClick={() => window.location.href = "/"}>Visit the Website</button>
      </div>
  </div>

  )
}

export default success