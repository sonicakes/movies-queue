import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function MovieTile({ id, movie }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1, // Visual feedback
    cursor: "grab",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginBottom: "10px",
    display: "flex",
    gap: "15px",
    alignItems: "center",
    boxShadow: isDragging ? "0 5px 15px rgba(0,0,0,0.1)" : "none",
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {movie.image && (     
         <img src={movie.image} alt={movie.title} className="w-40 rounded-md h-40 object-cover" />
)}
      <div>
        <h3 className="capitalize text-xl font-semibold" style={{ margin: 0 }}>{movie.title}</h3>
        <p className="text-sm pt-1" style={{ margin: 0, color: "#666" }}>
          {movie.year} • Directed by <span className="capitalize">{movie.director}</span>
        </p>
        <p className="pt-4 text-xs font-mono">{movie.location}</p>
      </div>
     
    </div>
  );
}

export default MovieTile;