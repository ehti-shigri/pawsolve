import { useState } from 'react';
import { Astro } from 'astro';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ q: query });
    Astro.redirect(`/search?${params.toString()}`);
  };
  return (
    <form onSubmit={handleSubmit} className="flex items-center justify-center space-x-2">
      <input
        type="text"
        placeholder="Enter pet problem…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border rounded px-3 py-2 w-64"
        required
      />
      <button type="submit" className="bg-accent text-white px-4 py-2 rounded">
        Search
      </button>
    </form>
  );
}
