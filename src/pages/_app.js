import React from 'react'
import QuestionContextProvider from '@/utils/QustionContext'
import UserContextProvider from '@/utils/UserContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import Head from 'next/head';
import "../../assets/css/styles.scss"
const App = ({ Component, pageprops }) => {
  return (
    <>
      <QuestionContextProvider>
        <UserContextProvider>
          <Head>
            <link rel='icon' href='/public/favicon.svg' />
          </Head>
          <Component {...pageprops} />
        </UserContextProvider>
      </QuestionContextProvider>
    </>
  )
}

export default App