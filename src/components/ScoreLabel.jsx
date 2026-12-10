import "../styles/ScoreLabel.css";

function ScoreLabel({ bestScore, currentScore }) {
  return (
    <div id="score-label">
      Best Score: {bestScore}
      <br />
      Current Score: {currentScore}
    </div>
  );
}

export default ScoreLabel;
