"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { RMCharacter, RMResponse } from "../types/rickAndMorty";

interface Props {
  initialData: RMResponse;
}

export default function ClientSearch({ initialData }: Props) {
  const [characters, setCharacters] = useState<RMCharacter[]>(initialData.results);
  const [filters, setFilters] = useState({ name: "", status: "", type: "", gender: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchFilteredData = async () => {
      setLoading(true);
      const queryParams = new URLSearchParams(
        Object.entries(filters).filter(([_, v]) => v !== "")
      ).toString();

      try {
        if (!queryParams) {
          setCharacters(initialData.results);
          return;
        }
        const res = await fetch(`https://rickandmortyapi.com/api/character/?${queryParams}`);
        if (res.ok) {
          const data = await res.json();
          setCharacters(data.results);
        } else {
          setCharacters([]);
        }
      } catch (error) {
        console.error("Error al buscar:", error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(() => fetchFilteredData(), 500);
    return () => clearTimeout(timeoutId);
  }, [filters, initialData]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <div className="bg-slate-800 p-6 rounded-xl mb-8 grid grid-cols-1 md:grid-cols-4 gap-4 shadow-lg">
        <input type="text" name="name" placeholder="Nombre..." onChange={handleFilterChange} className="p-3 rounded bg-slate-700 text-white focus:ring-2 focus:ring-green-400 outline-none" />
        <select name="status" onChange={handleFilterChange} className="p-3 rounded bg-slate-700 text-white focus:ring-2 focus:ring-green-400 outline-none">
          <option value="">Estado (Todos)</option>
          <option value="alive">Vivo</option>
          <option value="dead">Muerto</option>
          <option value="unknown">Desconocido</option>
        </select>
        <select name="gender" onChange={handleFilterChange} className="p-3 rounded bg-slate-700 text-white focus:ring-2 focus:ring-green-400 outline-none">
          <option value="">Género (Todos)</option>
          <option value="female">Femenino</option>
          <option value="male">Masculino</option>
          <option value="genderless">Sin género</option>
          <option value="unknown">Desconocido</option>
        </select>
        <input type="text" name="type" placeholder="Tipo..." onChange={handleFilterChange} className="p-3 rounded bg-slate-700 text-white focus:ring-2 focus:ring-green-400 outline-none" />
      </div>

      {loading ? (
        <p className="text-center text-green-400 text-xl font-bold animate-pulse">Buscando en el multiverso...</p>
      ) : characters.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {characters.map((char) => (
            <Link key={char.id} href={`/${char.id}`} className="transform transition hover:scale-105">
              <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700 hover:border-green-400">
                <Image src={char.image} alt={char.name} width={300} height={300} className="w-full h-48 object-cover" priority={false} />
                <div className="p-4">
                  <h2 className="text-xl font-bold text-white truncate">{char.name}</h2>
                  <p className="text-gray-400 mt-1 capitalize flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${char.status === 'Alive' ? 'bg-green-500' : char.status === 'Dead' ? 'bg-red-500' : 'bg-gray-500'}`}></span>
                    {char.status} - {char.species}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-400 text-xl">No se encontraron personajes.</p>
      )}
    </div>
  );
}