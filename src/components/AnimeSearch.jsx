import { useState, useEffect } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { catalog, searchAnime } from '../lib/animeSearch';
import { starters } from '../lib/starters';
import { AnimeCard } from './AnimeCard';

function DraggableSearchResult({ anime, onSelect, onHoverStart, onHoverEnd }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `search-${anime.mal_id}`,
    data: { anime, fromSearch: true },
  });

  return (
    <Motion.div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      aria-label={anime.title}
      onKeyDown={event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(anime);
        }
      }}
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
      className={`cursor-grab active:cursor-grabbing relative ${isDragging ? 'opacity-40 grayscale' : ''}`}
    >
      <AnimeCard 
        anime={anime} 
        onClick={() => onSelect(anime)}
        onHoverStart={() => onHoverStart(anime)}
        onHoverEnd={onHoverEnd}
      />
      
      <div className="absolute top-2 right-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-20">
        <div className="bg-blue-600/80 backdrop-blur-sm p-1 rounded-full shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
        </div>
      </div>
    </Motion.div>
  );
}

export function AnimeSearch({ rows, onSelect, onHoverStart, onHoverEnd, existingIds }) {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState(null);
  const [target, setTarget] = useState('bank');
  const destination = rows.some(row => row.id === target) ? target : 'bank';
  const term = query.trim();
  const current = response?.term === term ? response : null;
  const results = term.length >= 3 && !current ? [] : current?.results ?? starters.filter(anime =>
    anime.title.toLowerCase().includes(term.toLowerCase())
  );
  const loading = term.length >= 3 && !current;
  const hasError = current?.error;

  useEffect(() => {
    if (term.length < 3) return;
    const controller = new AbortController();
    const deadline = setTimeout(() => {
      controller.abort();
      setResponse({ term, error: true });
    }, 8000);
    const timer = setTimeout(async () => {
      try {
        const results = await searchAnime(term, controller.signal);
        if (!controller.signal.aborted) setResponse({ term, results });
      } catch {
        if (!controller.signal.aborted) setResponse({ term, error: true });
      } finally {
        clearTimeout(deadline);
      }
    }, 400);
    return () => {
      clearTimeout(deadline);
      clearTimeout(timer);
      controller.abort();
    };
  }, [term]);

  const visibleResults = results.filter(anime => !existingIds.has(anime.mal_id));

  return (
    <div className="flex min-h-0 flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-lg">Buscar anime</h2>
        {current && !hasError && <span className="text-xs text-blue-300">{catalog}</span>}
      </div>
      <div className="relative group shrink-0">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-500 group-focus-within:text-blue-500 transition-colors" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
        </div>
        <input 
            type="text" 
            aria-label="Buscar anime" placeholder="Escribe al menos 3 letras"
            value={query} 
            onChange={(e) => setQuery(e.target.value)} 
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all shadow-inner text-sm"
        />
        {loading && (
            <div className="absolute right-3 top-3">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
            </div>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-300">
        Añadir a
        <select className="min-w-0 flex-1 rounded-lg border border-gray-700 bg-gray-900 p-2 text-white"
                value={destination} onChange={event => setTarget(event.target.value)}>
          <option value="bank">Mi colección</option>
          {rows.map(row => <option key={row.id} value={row.id}>Fila {row.label}</option>)}
        </select>
      </label>
      <p className="text-sm text-gray-400">Toca una portada para añadirla o arrástrala a una fila.</p>
      {hasError && <p className="text-sm text-amber-300" role="status">{catalog} no responde. Borra la búsqueda para usar la selección local.</p>}
      <div className="overflow-y-auto custom-scrollbar min-h-0" aria-live="polite">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(96px,1fr))] justify-items-center gap-2 pb-2">
            <AnimatePresence>
                {visibleResults.map((anime) => (
                <DraggableSearchResult 
                    key={anime.mal_id} 
                    anime={anime} 
                    onSelect={anime => onSelect(anime, destination)}
                    onHoverStart={onHoverStart}
                    onHoverEnd={onHoverEnd}
                />
                ))}
            </AnimatePresence>
            
            {visibleResults.length === 0 && !loading && !hasError && (
                <div className="col-span-full text-center text-gray-300 py-4 flex flex-col items-center gap-2">
                   {term && term.length < 3 ? (
                       <span className="text-xs">Escribe al menos 3 letras...</span>
                   ) : results.length > 0 ? (
                       <span className="text-xs">¡Ya tienes todos estos animes!</span>
                   ) : (
                       <>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                        <span className="text-xs">Sin resultados</span>
                       </>
                   )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
}