import { useState } from "react";

function SearchBar({ onSearch }) {
  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(input);
  }

  return (
    <div className="bg-gray-900 py-6">
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto flex gap-2 px-4"
      >
        <input
          type="text"
          placeholder="Search for a movie..."
          className="flex-1 p-3 rounded-md outline-none bg-amber-50"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="bg-yellow-500 px-6 py-3 rounded-md font-semibold hover:bg-yellow-400"
        >
          Search
        </button>
      </form>
    </div>
  );
}

export default SearchBar;
