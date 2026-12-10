import { useState, useEffect } from "react";
import "../styles/Card.css";

function Card({ id, onClick }) {
  const [pokemonInfo, setPokemonInfo] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function fetchPokemon(id) {
      try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await response.json();

        if (!ignore) {
          setPokemonInfo({
            name: data.name,
            imgSrc: data.sprites.front_default,
          });
        }
      } catch (error) {
        console.error("Fetch error:", error.message);
      }
    }

    fetchPokemon(id);

    return () => {
      ignore = true;
    };
  }, [id]);

  return (
    <button className="card" onClick={() => onClick(id)}>
      {pokemonInfo && (
        <>
          <img src={pokemonInfo.imgSrc} alt="" />
          <span>{pokemonInfo.name}</span>
        </>
      )}
    </button>
  );
}

export default Card;
