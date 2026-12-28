import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { GameInfo } from '../app/App'

export function GenericGame({ game }: { game: GameInfo }) {
  const [score, setScore] = useState(0)
  return (
    <div className="game-page">
      <div className="game-top"><h1>{game.title}</h1><Link to="/games">← All games</Link></div>
      <div className="game-board">
        <div className="generic-game">
          <div className="game-status">Score: {score}</div>
          <div className="generic-arena" style={{ background: `linear-gradient(145deg, ${game.accent}, #25243b)` }}><span>{game.icon}</span></div>
          <button className="game-action" onClick={() => setScore(value => value + 10)}>Score +10</button>
        </div>
      </div>
    </div>
  )
}
