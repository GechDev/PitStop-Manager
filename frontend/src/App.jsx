
import './App.css'

import {Routes, Route} from 'react-router';
import Home from './pages/Home';
import Login from './pages/login';
import AddEmployee from './pages/AddEmployee';


function App() {
 

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-employee" element={<AddEmployee />} />
        <Route path="/home" element={<Home />} />
      </Routes>
     
    </div>
  )
}

export default App
