
const KEY_ROWS = [
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM"
];

export default function Keyboard({
  statuses,
  onKeyPress
}) {

  const renderKey = (key) => {

    const status = statuses[key] || "";

    return (

      <button
        key={key}
        type="button"
        className={`key ${
          status ? `key-${status}` : ""
        }`}
        onClick={() => onKeyPress(key)}
      >

        {key}

      </button>

    );

  };

  return (

    <div className="keyboard">

      {KEY_ROWS.map((row, index) => (

        <div
          className="keyboard-row"
          key={row}
        >

          {index === 2 && (

            <button
              className="key key-wide"
              onClick={() => onKeyPress("ENTER")}
            >
              ENTER
            </button>

          )}

          {row.split("").map(renderKey)}

          {index === 2 && (

            <button
              className="key key-wide"
              onClick={() => onKeyPress("BACKSPACE")}
            >
              ⌫
            </button>

          )}

        </div>

      ))}

    </div>

  );
}
