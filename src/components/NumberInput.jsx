import "../styles/NumberInput.css";

function NumberInput({ value, onChange }) {
  return (
    <div id="number-input">
      <span>Number of cards: </span>
      <input
        type="number"
        value={value}
        onChange={onChange}
        min={1}
        max={1024}
      />
    </div>
  );
}

export default NumberInput;
