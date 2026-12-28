import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TileBoard } from './components/TileBoard'

export function VitaGame() {
  const [score,setScore] = useState(0)
  return <div className="game-page"><div className="game-top"><h1>Vita</h1><Link to="/games">← All games</Link></div><div className="game-status">Level 8 · Score {score}</div><div className="game-board"><TileBoard onScore={setScore}/></div></div>
}
