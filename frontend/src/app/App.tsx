import { useEffect, useState } from 'react'
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { Bell, ChevronRight, CircleUserRound, Flame, Home, LayoutGrid, Search, Trophy, Users } from 'lucide-react'
import { VitaGame } from '../games/vita/VitaGame'
import { TicTacToeGame } from '../games/tic-tac-toe/TicTacToeGame'
import { MemoryMatchGame } from '../games/memory-match/MemoryMatchGame'
import { CsQuizGame } from '../games/cs-quiz/CsQuizGame'
import { GenericGame } from '../games/GenericGame'

export type GameInfo = { id: string; title: string; category: string; players: string; accent: string; icon: string; route: string }
type GameCatalogItem = { id: string; title: string; category: string }

export const games: GameInfo[] = [
  { id: 'block-blast', title: 'Block Blast', category: 'Puzzle', players: '12.4k', accent: '#8b5cf6', icon: '◆', route: '/games/block-blast' },
  { id: 'eight-ball-pool', title: '8-Ball Pool', category: 'Sports', players: '8.1k', accent: '#22c55e', icon: '●', route: '/games/eight-ball-pool' },
  { id: 'tic-tac-toe', title: 'Tic-Tac-Toe', category: 'Classic', players: '20.8k', accent: '#0ea5e9', icon: '✕', route: '/games/tic-tac-toe' },
  { id: 'memory-match', title: 'Memory Match', category: 'Puzzle', players: '6.7k', accent: '#ec4899', icon: '◆', route: '/games/memory-match' },
  { id: 'vita', title: 'Vita', category: 'Adventure', players: '9.3k', accent: '#f97316', icon: '🍊', route: '/games/vita' },
  { id: 'patches', title: 'Patches', category: 'Strategy', players: '4.2k', accent: '#14b8a6', icon: '▦', route: '/games/patches' },
  { id: 'connect-colors', title: 'Connect Colors', category: 'Puzzle', players: '7.8k', accent: '#6366f1', icon: '●', route: '/games/connect-colors' },
  { id: 'snake-ladder', title: 'Snake & Ladder', category: 'Board', players: '5.5k', accent: '#eab308', icon: '🐍', route: '/games/snake-ladder' },
  { id: 'basketball', title: 'Basketball', category: 'Sports', players: '11.2k', accent: '#fb7185', icon: '🏀', route: '/games/basketball' },
  { id: 'cs-quiz', title: 'CS Quiz', category: 'Quiz', players: '18.6k', accent: '#3b82f6', icon: '⌘', route: '/games/cs-quiz' },
]

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink to="/" className="brand"><span className="brand-mark">F</span><span>funzzyame</span></NavLink>
        <nav className="side-nav">
          <NavLink to="/" end><Home size={19}/>Home</NavLink>
          <NavLink to="/games"><LayoutGrid size={19}/>Games</NavLink>
          <NavLink to="/leaderboard"><Trophy size={19}/>Leaderboard</NavLink>
          <NavLink to="/friends"><Users size={19}/>Friends</NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="streak-card"><div className="streak-icon"><Flame size={18}/></div><div><strong>7 day streak</strong><span>Keep it going!</span></div></div>
          <NavLink to="/profile" className="profile-chip"><span className="avatar">NP</span><div><strong>Nilufa</strong><span>Level 12</span></div></NavLink>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button className="search"><Search size={18}/><span>Search games</span><kbd>⌘ K</kbd></button>
          <div className="top-actions"><button className="icon-button" aria-label="Notifications"><Bell size={18}/><span className="notification-dot"/></button><NavLink to="/profile" className="top-avatar"><CircleUserRound size={21}/></NavLink></div>
        </header>
        {children}
      </main>
    </div>
  )
}

function GameCard({ game }: { game: GameInfo }) {
  return (
    <NavLink to={game.route} className="game-card">
      <div className="game-cover" style={{ background: `linear-gradient(145deg, ${game.accent}, #17172b)` }}>
        <span>{game.icon}</span><div className="game-cover-shine"/>
      </div>
      <div className="game-meta"><strong>{game.title}</strong><span>{game.category} · {game.players} playing</span></div>
    </NavLink>
  )
}

function mergeCatalog(catalog: GameCatalogItem[]): GameInfo[] {
  const catalogById = new Map(catalog.map(game => [game.id, game]))

  return games
    .map(game => {
      const catalogItem = catalogById.get(game.id)
      return catalogItem ? { ...game, title: catalogItem.title, category: catalogItem.category } : null
    })
    .filter((game): game is GameInfo => game !== null)
}

function useGameCatalog() {
  const [catalog, setCatalog] = useState<GameInfo[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/games', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error(`Catalog request failed (${response.status})`)
        return response.json() as Promise<GameCatalogItem[]>
      })
      .then(items => setCatalog(mergeCatalog(items)))
      .catch(error => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setError(error instanceof Error ? error.message : 'Unable to load games')
      })

    return () => controller.abort()
  }, [])

  return { catalog, error }
}

function HomePage() {
  const navigate = useNavigate()
  const { catalog, error } = useGameCatalog()
  const popularGames = catalog?.slice(0, 5) ?? games.slice(0, 5)
  return <Layout><div className="page home-page">
    <section className="hero-banner">
      <div className="hero-copy"><span className="eyebrow">WEEKLY CHALLENGE</span><h1>Ready for a<br/><em>fun break?</em></h1><p>Jump into quick games, challenge friends, and climb the leaderboard.</p><button onClick={() => navigate('/games/vita')}>Play Vita <ChevronRight size={17}/></button></div>
      <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-shape hero-shape-one">✦</div><div className="hero-shape hero-shape-two">●</div><div className="hero-character"><span>●ᴗ●</span></div></div>
    </section>
    <section className="section-block">
      <div className="section-heading"><div><span className="eyebrow">DISCOVER</span><h2>Popular games</h2></div><NavLink to="/games">View all <ChevronRight size={16}/></NavLink></div>
      {error && <p className="catalog-error" role="alert">Catalog unavailable: {error}</p>}
      {catalog === null && !error && <p className="catalog-loading" role="status">Loading games...</p>}
      {catalog !== null && <div className="game-grid">{popularGames.map(game => <GameCard key={game.id} game={game}/>)}</div>}
    </section>
    <div className="lower-grid">
      <section className="continue-card"><div className="section-heading compact"><div><span className="eyebrow">CONTINUE</span><h2>Pick up where you left off</h2></div></div><div className="continue-row"><div className="continue-icon">🍊</div><div><strong>Vita</strong><span>Level 8 · 72% complete</span><div className="progress"><i/></div></div><button onClick={() => navigate('/games/vita')}>Continue</button></div></section>
      <section className="leader-card"><div className="section-heading compact"><div><span className="eyebrow">THIS WEEK</span><h2>Leaderboard</h2></div></div>{[['1','LM','Luna','2,840'],['2','AR','Arjun','2,690'],['3','NP','Nilufa','2,540']].map(([rank,initials,name,points])=><div className="rank-row" key={rank}><b>{rank}</b><span className="rank-avatar">{initials}</span><strong>{name}</strong><em>{points} pts</em></div>)}</section>
    </div>
  </div></Layout>
}

function GamesPage() {
  const { catalog, error } = useGameCatalog()
  return <Layout><div className="page catalog-page"><div className="catalog-heading"><span className="eyebrow">EXPLORE</span><h1>All games</h1><p>Pick a challenge and start playing.</p></div>
    {error && <p className="catalog-error" role="alert">Catalog unavailable: {error}</p>}
    {catalog === null && !error && <p className="catalog-loading" role="status">Loading games...</p>}
    {catalog !== null && <div className="game-grid catalog-grid">{catalog.map(game => <GameCard key={game.id} game={game}/>)}</div>}
  </div></Layout>
}

function GamePage({ game }: { game: GameInfo }) {
  return <Layout>{game.id === 'vita' && <VitaGame/>}{game.id === 'tic-tac-toe' && <TicTacToeGame/>}{game.id === 'memory-match' && <MemoryMatchGame/>}{game.id === 'cs-quiz' && <CsQuizGame/>}{!['vita','tic-tac-toe','memory-match','cs-quiz'].includes(game.id) && <GenericGame game={game}/>}</Layout>
}

function SimplePage({ title, eyebrow }: { title:string; eyebrow:string }) {
  return <Layout><div className="page simple-page"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>This part of Funzzyame is ready for your next milestone.</p></div></Layout>
}

export default function App() {
  return <Routes><Route path="/" element={<HomePage/>}/><Route path="/games" element={<GamesPage/>}/>{games.map(game => <Route key={game.id} path={game.route} element={<GamePage game={game}/>}/>)}<Route path="/leaderboard" element={<SimplePage title="Leaderboard" eyebrow="WEEKLY RANKINGS"/>}/><Route path="/friends" element={<SimplePage title="Friends" eyebrow="SOCIAL"/>}/><Route path="/profile" element={<SimplePage title="Your profile" eyebrow="LEVEL 12"/>}/></Routes>
}
