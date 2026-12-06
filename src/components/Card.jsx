import '../styles/Card.css'

function Card({ imgSrc, onClick }) {
  return <button className="card" onClick={onClick}>
    <img src={imgSrc} alt="" />
    <span>Text</span>
  </button>
}

export default Card
