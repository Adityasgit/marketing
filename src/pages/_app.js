import React from 'react'
import QuestionContextProvider from '@/utils/QustionContext'
import 'bootstrap/dist/css/bootstrap.min.css';

import "../../assets/css/styles.scss"
const App = ({ Component, pageprops }) => {
  return (
    <>
      <QuestionContextProvider>
        <Component {...pageprops} />
      </QuestionContextProvider>
    </>
  )
}

export default App