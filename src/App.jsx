import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/Login'
import { Route, Routes } from 'react-router-dom'
import FavAcc from './components/FavAcc'
import AddFavAcc from './components/AddFavAcc.jsx'
import EditFavAcc from './components/EditFavAcc.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    <Routes>
      <Route path="/" element={<Login />} />
     <Route path="/fav-acc" element={<FavAcc />} />
 <Route path="/add-fav-acc" element={<AddFavAcc />} />
<Route path="/edit-fav-acc/:id" element={<EditFavAcc />} />
    </Routes>
          </>
  )
}

export default App
