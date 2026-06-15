'use client';
import { useState } from 'react';

export default function Home() {
  const [query, setQuery] = useState('');
  const [gif, setGif] = useState(null);
  const [loading, setLoading] = useState(false);

  const buscarGif = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);

    const res = await fetch(`/api/search?query=${query}`);
    const data = await res.json();

    if (data.data && data.data.length > 0) {
      setGif(data.data[0].images.fixed_height.url);
    } else {
      alert("No se encontró ningún GIF");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-tr from-indigo-600 to-purple-500 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-2xl text-center">
        
        <h1 className="text-3xl font-extrabold text-purple-700 mb-6 tracking-tight">
          Buscador Giphy
        </h1>
        
        <form onSubmit={buscarGif} className="flex gap-2 mb-4">
          <input 
            value={query} 
            onChange={(e) => setQuery(e.target.value)} 
            placeholder="Escribe algo para buscar..."
            className="flex-1 px-4 py-2 border border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 text-black text-sm"
          />
          <button 
            type="submit" 
            className="bg-purple-600 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-purple-700 transition-colors shadow-md"
          >
            Buscar
          </button>
        </form>

        {loading && (
          <p className="text-purple-600 font-semibold animate-pulse py-2">
            Buscando el GIF en Giphy...
          </p>
        )}
        
        {gif && (
          <div className="mt-4 border border-purple-100 rounded-xl p-2 bg-purple-50 w-full shadow-inner">
            {/* He añadido el Enlace para abrir el GIF en otra pestaña */}
            <a href={gif} target="_blank" rel="noopener noreferrer" className="block cursor-pointer">
              <img 
                src={gif} 
                alt="gif resultado" 
                className="w-full h-auto rounded-lg shadow-sm mx-auto hover:opacity-80 transition-opacity" 
              />
            </a>
          </div>
        )}
        
      </div>
    </main>
  );
}