import React from 'react'
import QuestionContextProvider from '@/utils/QustionContext'
import UserContextProvider from '@/utils/UserContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import Head from 'next/head';
import "../../assets/css/styles.scss"
import RouterContextProvider from '@/utils/RouterContext';
const App = ({ Component, pageprops }) => {
  return (
    <>
      <Head>
        <link rel='icon' href='/favicon.svg' />
      </Head>
      <RouterContextProvider>
        <QuestionContextProvider>
          <UserContextProvider>
            <Component {...pageprops} />
          </UserContextProvider>
        </QuestionContextProvider>
      </RouterContextProvider>
    </>
  )
}

export default App