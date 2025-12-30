import FaceExpressionDetector from './components/FaceExpressionDetector.jsx'
import { useState } from 'react'
import './App.css'
import Moodsongs from './components/Moodsongs.jsx'
import Navbar from './components/Navbar.jsx'

function App() {

  const [songs, setSongs] = useState([])
  const [currentMood, setCurrentMood] = useState('neutral')

  return (
    <div className={`app-container mood-${currentMood}`}>
      <Navbar />
      <FaceExpressionDetector setSongs={setSongs} setCurrentMood={setCurrentMood} />
      <Moodsongs songs={songs} />
    </div>
  )
}

export default App
