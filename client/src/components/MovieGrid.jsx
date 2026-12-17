
import MovieCard from "./MovieCard";
import MovieSkeleton from "./MovieSkeleton";

function MovieGrid({ movies, title, showRemove = false, loading = false }) {
  return (
    <section className="movie-section">
      <h2>{title}</h2>

      {loading ? (
        <div className="movie-grid">
          {Array.from({ length: 8 }).map((_, index) => (
            <MovieSkeleton key={index} />
          ))}
        </div>
      ) : movies.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              showRemove={showRemove}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MovieGrid;
