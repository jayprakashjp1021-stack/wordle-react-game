
import { useCallback, useEffect, useMemo, useState } from "react";

import GameBoard from "./components/GameBoard.jsx";
import Keyboard from "./components/Keyboard.jsx";
import GameModal from "./components/GameModal.jsx";

import {
  evaluateGuess,
  getKeyboardStatuses
} from "./utils/gameLogic.js";

import {
  SOLUTIONS,
  VALID_GUESSES
} from "./utils/words.js";

const chooseSolution = () => {
  return SOLUTIONS[
    Math.floor(Math.random() * SOLUTIONS.length)
  ];
};

export default function App() {

  const [solutionWord, setSolutionWord] =
    useState(chooseSolution);

  const [currentGuess, setCurrentGuess] =
    useState("");

  const [pastGuesses, setPastGuesses] =
    useState([]);

  const [gameStatus, setGameStatus] =
    useState("IN_PROGRESS");

  const [message, setMessage] =
    useState("");

  const keyboardStatuses = useMemo(() => {
    return getKeyboardStatuses(
      pastGuesses,
      solutionWord
    );
  }, [pastGuesses, solutionWord]);

  const showMessage = useCallback((text) => {
    setMessage(text);

    window.clearTimeout(showMessage.timeoutId);

    showMessage.timeoutId = window.setTimeout(() => {
      setMessage("");
    }, 1800);

  }, []);

  const handleKey = useCallback((key) => {

    if (gameStatus !== "IN_PROGRESS") {
      return;
    }

    if (key === "ENTER") {

      if (currentGuess.length !== 5) {
        showMessage("Enter a 5-letter word.");
        return;
      }

      if (
        !VALID_GUESSES.has(currentGuess) &&
        !SOLUTIONS.includes(currentGuess)
      ) {
        showMessage("Word not in the word list.");
        return;
      }

      const nextGuesses = [
        ...pastGuesses,
        currentGuess
      ];

      setPastGuesses(nextGuesses);
      setCurrentGuess("");

      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      }

      else if (nextGuesses.length === 6) {
        setGameStatus("LOST");
      }

      return;
    }

    if (key === "BACKSPACE") {
      setCurrentGuess((guess) =>
        guess.slice(0, -1)
      );
      return;
    }

    if (/^[A-Z]$/.test(key)) {
      setCurrentGuess((guess) => {
        if (guess.length < 5) {
          return guess + key;
        }

        return guess;
      });
    }

  }, [
    currentGuess,
    gameStatus,
    pastGuesses,
    solutionWord,
    showMessage
  ]);

  // Physical keyboard support
  useEffect(() => {

    const onKeyDown = (event) => {

      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }

      if (event.key === "Enter") {
        event.preventDefault();
        handleKey("ENTER");
      }

      else if (event.key === "Backspace") {
        event.preventDefault();
        handleKey("BACKSPACE");
      }

      else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKey(event.key.toUpperCase());
      }
    };

    window.addEventListener(
      "keydown",
      onKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        onKeyDown
      );
    };

  }, [handleKey]);

  // Restart game
  const restartGame = () => {

    setSolutionWord(chooseSolution());

    setCurrentGuess("");

    setPastGuesses([]);

    setGameStatus("IN_PROGRESS");

    setMessage("");
  };

  const evaluatedGuesses = pastGuesses.map(
    (guess) => ({
      guess,
      statuses: evaluateGuess(
        guess,
        solutionWord
      )
    })
  );

  return (

    <main className="app">

      <header className="header">

        <div className="header-spacer"></div>

        <h1>WORDLE</h1>

        <button
          className="restart-button"
          onClick={restartGame}
          title="New Game"
        >
          ↻
        </button>

      </header>

      <section className="game-area">

        <p className="instructions">
          Guess the 5-letter word in 6 tries.
        </p>

        {message && (
          <div className="toast">
            {message}
          </div>
        )}

        <GameBoard
          evaluatedGuesses={evaluatedGuesses}
          currentGuess={currentGuess}
        />

        <Keyboard
          statuses={keyboardStatuses}
          onKeyPress={handleKey}
        />

      </section>

      {gameStatus !== "IN_PROGRESS" && (

        <GameModal
          status={gameStatus}
          solution={solutionWord}
          onRestart={restartGame}
        />

      )}

      <footer className="footer">
        <span>Built with React</span>
        <span>
          Use your keyboard or tap the keys
        </span>
      </footer>

    </main>
  );
}
