import oneDie from "../assets/images/one-die.png"
import twoDie from "../assets/images/two-die.png"
import threeDie from "../assets/images/three-die.png"
import fourDie from "../assets/images/four-die.png"
import fiveDie from "../assets/images/five-die.png"
import sixDie from "../assets/images/six-die.png"

function Die(props) {
  const { id, value, isHeld, holdDie } = props
  const imageSources = [oneDie, twoDie, threeDie, fourDie, fiveDie, sixDie]

  // takes the proper image for each die
  const img = imageSources[value - 1]

  return (
    <button
      onClick={(event) => holdDie(id, value)}
      className={"die" + (isHeld ? " held-die" : "")}
      aria-pressed={isHeld}
      aria-label={`Die with value ${value}, ${isHeld ? "held" : "not held"}`}
    >
      <img className="die-image" src={img} alt={value} />
    </button>
  )
}

export default Die