import { useState } from 'react'
import { Link } from 'react-router-dom'

export function MemoryMatchGame() {
  const [cards]=useState(['🍓','🍋','🍇','🍊','🍓','🍋','🍇','🍊','◆','●','◆','●'])
  const [open,setOpen]=useState<number[]>([])
  const [matched,setMatched]=useState<number[]>([])
  function flip(i:number){if(open.includes(i)||matched.includes(i)||open.length===2)return;const next=[...open,i];setOpen(next);if(next.length===2){const[a,b]=next;if(cards[a]===cards[b])setMatched([...matched,a,b]);setTimeout(()=>setOpen([]),650)}}
  return <div className="game-page"><div className="game-top"><h1>Memory Match</h1><Link to="/games">← All games</Link></div><div className="game-board"><div><div className="game-status">{matched.length===cards.length?'You matched every tile!':`${matched.length/2} pairs found`}</div><div className="memory-grid">{cards.map((card,i)=><button key={i} className={`memory-card ${open.includes(i)||matched.includes(i)?'open':''}`} onClick={()=>flip(i)}>{card}</button>)}</div></div></div></div>
}
