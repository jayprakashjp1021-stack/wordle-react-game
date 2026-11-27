
import Row from "./Row.jsx";

export default function GameBoard({
  evaluatedGuesses,
  currentGuess
}) {

  return (

    <div className="board">

      {Array.from(
        { length: 6 },
        (_, index) => {

          const completed = evaluatedGuesses[index];

          const isCurrent =
            index === evaluatedGuesses.length;

          const letters = completed
            ? completed.guess
            : isCurrent
              ? currentGuess
              : "";

          return (

            <Row
              key={index}
              letters={letters}
              statuses={completed?.statuses ?? []}
              isCurrent={isCurrent}
            />

          );

        }
      )}

    </div>

  );
}
