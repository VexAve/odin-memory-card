import '../styles/App.css'
import Card from './Card'
import Cards from './Cards'
import ScoreLabel from './ScoreLabel'

function App() {
  // <SelectNumCards onSelect={...} />
  // <Cards numCards={numCards} onClick={} />

  return <>
    <ScoreLabel bestScore={3} currentScore={1} />
    <Cards numCards={8} />
  </>
}

export default App
