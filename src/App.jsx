import { useEffect, useState, useRef } from "react"
import { nanoid } from "nanoid"
import Confetti from "react-confetti"
import { useWindowSize } from "react-use"
import { useStopwatch } from "react-timer-hook"
import "./App.css"

import Die from "./components/Die"

function App() {
  // initialize state
  const [dice, setDice] = useState(() => generateNewDice())
  const [gameState, setGameState] = useState({
    target: null,
    gameWon: null,
    timesRolled: 0,
    timer: 0
  })
  const {seconds, minutes, start, pause, reset} = useStopwatch({autoStart : false})
  const newGameRef = useRef(null)

  const {width, height} = useWindowSize

  // generate new dice when app loads
  function generateNewDice() {
    const diceArray = []
    for (let i = 0; i < 10; i++) {
      const randomNum = Math.ceil(Math.random() * 6)
      diceArray.push({
        id: nanoid(),
        value: randomNum,
        isHeld: false
      })
    }
    return diceArray
  }

  // create 10 <Die /> elements
  const dieComponents = dice.map(die => (
    <Die
      key={die.id}
      id={die.id}
      value={die.value}
      isHeld={die.isHeld}
      holdDie={holdDie}
    />
  ))
  
  // reset state as if the app reloaded
  function startOver() {
    resetTimer()
    setDice(generateNewDice())
    setGameState({target: null, diceHeld: 0, timesRolled: 0, timer: 0})
    gameWon = false
  }

  // start timer
  function startTimer() {
    start()
  }

  // pause timer
  function pauseTimer() {
    pause()
  }

  // reset timer
  function resetTimer() {
    reset(0, false)
  }

  // hold die
  function holdDie(id, value) {
    if (gameState.target === null) {
      startTimer()
      setDice(prevDice => {
        return prevDice.map(die => {
          if (die.id === id) {
            return {...die, isHeld: true}
          }
          else {
            return die
          }
        })
      }, (setGameState(prevGameState => ({...prevGameState, target: value}))))
    } else {
      setDice(prevDice => {
        return prevDice.map(die => {
          if (die.id === id && die.value === gameState.target) {
            return {...die, isHeld: true}
          }
          else {
            return die
          }
        })
      })
    }
  }

  // roll dice that are not held
  function rollDice() {
    setDice(prevDice => {
      return prevDice.map(prevDie => {
        const randomNum = Math.ceil(Math.random() * 6)
        if (prevDie.isHeld) {
          return prevDie
        }
        else return {...prevDie, value:randomNum}
      })
    }, setGameState(prevGameState => ({...prevGameState, timesRolled: prevGameState.timesRolled + 1})))
  }

  // check if every die is held and every value is the same
  let gameWon = dice.every(die => die.isHeld) &&
    dice.every(die => die.value === gameState.target)


  // focus new game button upon winning game
  useEffect(() => {
    if (gameWon) {
      pauseTimer()
      newGameRef.current.focus()
    }
  }, [gameWon])

  return (
    <main>
      {gameWon ? <Confetti width={width} height={height} /> : null }
      <div className="sr-only" aria-live="polite">Congratulations! You won! Press New Game to start a new game.</div>
      <h1>Tenzies</h1>
      <div className="rules">
        Roll until all dice are the same. Click each die to freeze it at its current value between rolls.
      </div>
      <div className="die-container">
        {dieComponents}
      </div>
        <button ref={newGameRef} className="roll" onClick={gameWon ? startOver : rollDice}>
          {gameWon ? "New Game" : "Roll"}
        </button>
        <div className="game-data">
          <h3 className="times-rolled">Times Rolled: {gameState.timesRolled}</h3>
          <h3 className="time">
            <span>{minutes}:</span>
            <span>{seconds < 10 ? "0" : null}{seconds}</span>
          </h3>
        </div>
    </main>
  )
}

export default App
