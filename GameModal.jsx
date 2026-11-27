
export default function GameModal({
  status,
  solution,
  onRestart
}) {

  const won = status === "WON";

  return (

    <div className="modal-backdrop">

      <section
        className="modal"
        role="dialog"
        aria-modal="true"
      >

        <h2>
          {won ? "Excellent!" : "Game Over"}
        </h2>

        <p>
          {won
            ? "You guessed the correct word."
            : "You used all 6 attempts."
          }
        </p>

        <p className="solution">
          The word was:

          <strong> {solution} </strong>

        </p>

        <button
          className="play-again"
          onClick={onRestart}
        >
          Play Again
        </button>

      </section>

    </div>

  );
}

