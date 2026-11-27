
export default function Tile({
  letter,
  status
}) {

  const className = [
    "tile",
    letter ? "tile-filled" : "",
    status ? `tile-${status}` : ""
  ]
    .filter(Boolean)
    .join(" ");

  return (

    <div className={className}>

      {letter}

    </div>

  );
}
