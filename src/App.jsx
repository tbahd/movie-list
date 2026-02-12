import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";

// const API_KEY = " 4cf88fe8";
const API_KEY = "f84fc31d";

function App() {
  const[searchTerm, setSearchTerm] = useState('')
  const [movies, setMovies] = useState([])
  const [totalResults, setTotalResults] = useState(0)
  const [loading, setLoading] = useState(false)

    useEffect(() => {
      async function fetchMovies() {
        if (!searchTerm) return;

        try {
          setLoading(true);

          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`,
          );

          const data = await res.json();
          console.log(data)

          if (data.Response === "True") {
            setMovies(data.Search);
            setTotalResults(data.totalResults);
          } else {
            setMovies([]);
            setTotalResults(0);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      }

      fetchMovies();
    }, [searchTerm]);



  return (
    <div className="min-h-screen bg-gray-100">
      <SearchBar onSearch={setSearchTerm}/>

      <div className="max-w-6xl mx-auto px-4 py-5">
        {loading && <p className="text-center">Loading</p>}

        {!loading && <>
        <p className="mb-4 text-gray-700">{totalResults} results found</p>

        <MovieGrid movies={movies}/>
        </>}

      </div>
    </div>
  )
}

export default App

