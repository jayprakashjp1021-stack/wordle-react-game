
import Tile from "./Tile.jsx";

export default function Row({
  letters,
  statuses,
  isCurrent
}) {

  return (

    <div className="row">

      {Array.from(
        { length: 5 },
        (_, index) => (

          <Tile
            key={index}
            letter={letters[index] ?? ""}
            status={statuses[index] ?? ""}
          />

        )
      )}

    </div>

  );
}
