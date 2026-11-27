
export function evaluateGuess(guess, solution) {

  const result = Array(5).fill("absent");

  const remaining = solution.split("");

  // First pass: Find correct letters
  for (let i = 0; i < 5; i++) {

    if (guess[i] === solution[i]) {

      result[i] = "correct";

      remaining[i] = null;

    }

  }

  // Second pass: Find letters in different positions
  for (let i = 0; i < 5; i++) {

    if (result[i] === "correct") {
      continue;
    }

    const matchIndex = remaining.indexOf(
      guess[i]
    );

    if (matchIndex !== -1) {

      result[i] = "present";

      remaining[matchIndex] = null;

    }

  }

  return result;

}


// Keyboard color priority
const STATUS_PRIORITY = {
  absent: 1,
  present: 2,
  correct: 3
};


// Update virtual keyboard colors
export function getKeyboardStatuses(
  guesses,
  solution
) {

  const statuses = {};

  for (const guess of guesses) {

    const evaluation = evaluateGuess(
      guess,
      solution
    );

    guess.split("").forEach((letter, index) => {

      const nextStatus = evaluation[index];

      const oldStatus = statuses[letter];

      if (
        !oldStatus ||
        STATUS_PRIORITY[nextStatus] >
        STATUS_PRIORITY[oldStatus]
      ) {

        statuses[letter] = nextStatus;

      }

    });

  }

  return statuses;

}

