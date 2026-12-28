import { useMemo, useState } from 'react'

export function TileBoard({onScore}:{onScore:(score:number)=>void}) {
  const tiles = useMemo(() => ['🍊','🍊','🍇','🍋','🍓','🍋','🍇','🍓','🍊','🍋','🍓','🍇','🍇','🍊','🍋','🍓','🍊','🍇','🍓','🍋','🍊','🍇','🍋','🍓','🍓','🍊','🍇','🍋','🍊','🍓','🍇','🍋','🍓','🍊','🍇','🍋'],[])
  const [selected,setSelected] = useState<number[]>([])
  const [score,setScore] = useState(0)
  function choose(index:number) {
    if (!selected.includes(index) && selected.length < 3) {
      const next=[...selected,index]; setSelected(next)
      if (next.length===3) {
        const values=next.map(i=>tiles[i])
        if (values.every(v=>v===values[0])) { const newScore=score+30; setScore(newScore); onScore(newScore); setTimeout(()=>setSelected([]),220) } else { setTimeout(()=>setSelected([]),220) }
      }
    }
  }
  return <div className="vita-board">{tiles.map((tile,i)=><button key={i} className={selected.includes(i)?'selected':''} onClick={()=>choose(i)}>{tile}</button>)}</div>
}
