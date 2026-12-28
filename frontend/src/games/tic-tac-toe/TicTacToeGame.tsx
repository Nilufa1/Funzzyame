import { useState } from 'react'
import { Link } from 'react-router-dom'

export function TicTacToeGame() {
  const [board,setBoard]=useState(Array(9).fill(''))
  const [turn,setTurn]=useState('X')
  const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
  const winner=lines.map(([a,b,c])=>board[a]&&board[a]===board[b]&&board[a]===board[c]?board[a]:null).find(Boolean)
  function play(i:number){ if(board[i]||winner)return; const next=[...board];next[i]=turn;setBoard(next);setTurn(turn==='X'?'O':'X') }
  return <div className="game-page"><div className="game-top"><h1>Tic-Tac-Toe</h1><Link to="/games">← All games</Link></div><div className="game-board"><div><div className="game-status">{winner?`${winner} wins!`:`${turn}'s turn`}</div><div className="ttt-grid">{board.map((cell,i)=><button key={i} className={cell.toLowerCase()} onClick={()=>play(i)}>{cell}</button>)}</div></div></div></div>
}
