import { useState } from 'react'
import { Link } from 'react-router-dom'

const questions=[{q:'What does CSS stand for?',a:['Computer Style Sheets','Cascading Style Sheets','Creative Style System','Colorful Style Syntax'],correct:1},{q:'Which language runs in the browser?',a:['Python','Java','JavaScript','C++'],correct:2},{q:'What does API stand for?',a:['Application Programming Interface','Applied Process Input','Advanced Program Internet','Application Port Interface'],correct:0}]
export function CsQuizGame(){
  const [index,setIndex]=useState(0);const [score,setScore]=useState(0);const [answered,setAnswered]=useState(false)
  function answer(i:number){if(answered)return;setAnswered(true);if(i===questions[index].correct)setScore(score+1)}
  function next(){setIndex(index===questions.length-1?0:index+1);setAnswered(false)}
  const question=questions[index]
  return <div className="game-page"><div className="game-top"><h1>CS Quiz</h1><Link to="/games">← All games</Link></div><div className="game-board"><div className="quiz-card"><div className="game-status">Question {index+1} · Score {score}</div><h2>{question.q}</h2><div className="quiz-options">{question.a.map((option,i)=><button key={option} className={answered&&i===question.correct?'correct':''} onClick={()=>answer(i)}>{option}</button>)}</div>{answered&&<button className="game-action" style={{marginTop:18}} onClick={next}>Next question</button>}</div></div></div>
}
