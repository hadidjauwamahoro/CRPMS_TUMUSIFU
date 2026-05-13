import './App.css'
import {BrowserRouter as Router,Routes,Route}  from 'react-router-dom'
import Car from './Pages/Car'
import Table from './Pages/Table'
import Home from './Pages/Home'
import Payment from './Pages/Payment'
import Body from './Pages/Body'
import Reports from './Pages/Reports'
import Services from './Pages/Services'
import ServiceRecord from './Pages/ServiceRecord'
import Logout from './Pages/Logout'

function App() {
  return (
  <>
  <Router>
    <Home/>
    <Routes>
      <Route path='/' element={<Body/>}/>
      <Route path='/car' element={<Car/>}/>
      <Route path='/list' element={<Table/>}/>
      <Route path='/record' element={<ServiceRecord/>}/>
      <Route path='/services' element={<Services/>}/>
      <Route path='/payment' element={<Payment/>}/>
      <Route path='/reports' element={<Reports/>}/>
    </Routes>
  </Router>
  </>
  )
}

export default App
