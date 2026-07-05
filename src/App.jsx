// eslint-disable-next-line no-unused-vars
import React, { Fragment } from 'react'
import Navbar from './components/Navbar'
import "./App.css"
import Main from './components/Main'

const App = () => {
  return (
    <Fragment id="mainn">
      <Navbar></Navbar>
      <Main></Main>
    </Fragment>
  )
}

export default App