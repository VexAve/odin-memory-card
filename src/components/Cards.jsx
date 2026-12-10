import { useState } from "react";
import "../styles/Cards.css";
import Card from "./Card";

function generateIds(num) {
  const ids = new Set();

  while (ids.size < num) {
    ids.add(Math.floor(Math.random() * 1024) + 1);
  }

  return [...ids];
}

function shuffleArray(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function Cards({ numCards, onClick }) {
  const [ids, setIds] = useState(() => generateIds(numCards));

  function handleClick(id) {
    setIds((prevIds) => shuffleArray(prevIds));
    onClick(id);
  }

  return (
    <div id="cards">
      {ids.map((id) => (
        <Card key={id} id={id} onClick={handleClick} />
      ))}
    </div>
  );
}

export default Cards;
