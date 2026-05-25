import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import MainPage from './Pages/Pages/MainPage';

function App() {

  return (

    <BrowserRouter>
      <Routes>
         <Route path='/' element={<MainPage/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
