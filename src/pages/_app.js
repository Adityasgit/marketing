import React from 'react'
import "../../assets/css/styles.scss"
const App = ({Component, pageprops}) => {
  return (
    <>
    <Component {...pageprops} />
    </>
  )
}

export default App