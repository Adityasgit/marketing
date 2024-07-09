import React from 'react'
import QuestionContextProvider from '@/utils/QustionContext'
import 'bootstrap/dist/css/bootstrap.min.css';
import Head from 'next/head';
import "../../assets/css/styles.scss"
const App = ({ Component, pageprops }) => {
  return (
    <>
      <QuestionContextProvider>
        <Head>
          <link rel='icon' href='/public/favicon.svg' />
        </Head>
        <Component {...pageprops} />
      </QuestionContextProvider>
    </>
  )
}

export default App