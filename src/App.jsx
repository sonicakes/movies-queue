import { useState, useEffect } from "react";
const API_URL = import.meta.env.VITE_ROOT_API;
import MovieTile from "./comps/MovieTile";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function handleDragEnd(event) {
    const { active, over } = event;

    // Add "over" check here
    if (over && active.id !== over.id) {
      setMovies((movies) => {
        // Note: Make sure your findIndex logic matches your ID format
        const oldIndex = movies.findIndex(
          (m) => m.title + "|" + m.year === active.id
        );
        const newIndex = movies.findIndex(
          (m) => m.title + "|" + m.year === over.id
        );
        return arrayMove(movies, oldIndex, newIndex);
      });
    }
  }
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("error fetching deets");
        const data = await res.json();
        setMovies(data);
        console.log(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);
  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext
        items={movies.map((m) => m.title + "|" + m.year)}
        strategy={verticalListSortingStrategy}
      >
        {" "}
        {movies.map((movie) => (
          <MovieTile
            key={movie.title + "|" + movie.year}
            id={movie.title + "|" + movie.year}
            movie={movie}
          />
        ))}
      </SortableContext>
    </DndContext>
  );
}

export default App;
