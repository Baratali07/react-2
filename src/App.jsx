
import './App.css'
import { Link, Route, Routes } from 'react-router-dom'
import Detail from './components/Detail/Detail'
import Home from './components/Home/Home'

// state vs props
// sostoyanie
// js fetch


function App() {
  
  return (
    <>
     <nav>
      <Link to="/">Home</Link>&nbsp;&nbsp;
      <Link to="/detail">Detail</Link>
     </nav>
      <Routes>
        <Route path='/' element={<Home/>} /> 
        <Route path='/detail/:id' element={<Detail/>} /> 
      </Routes>
    </>
  )
}

export default App
