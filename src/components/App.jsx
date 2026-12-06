import '../styles/App.css'
import Card from './Card'
import tempImage from '../Screenshot_20230120-174514.jpg'

function App() {
  // <ScoreLabel text="Best Score" score={bestScore} />
  // <ScoreLabel text="Current Score" score={currentScore} />

  // <SelectNumCards onSelect={...} />
  // <Cards numCards={numCards} onClick={} />

  return <>
    <Card imgSrc={tempImage} />
  </>
}

export default App
