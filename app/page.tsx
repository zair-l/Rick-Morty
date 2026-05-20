import { RMResponse } from "../types/rickAndMorty";
import ClientSearch from "./ClientSearch";

async function getInitialCharacters(): Promise<RMResponse> {
  const res = await fetch("https://rickandmortyapi.com/api/character", {
    cache: "force-cache", 
  });
  
  if (!res.ok) throw new Error("Error al cargar personajes");
  return res.json();
}

export default async function Home() {
  const initialData = await getInitialCharacters();

  return (
    <main className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-8 text-center drop-shadow-lg">
          Rick & Morty Explorer
        </h1>
        <ClientSearch initialData={initialData} />
      </div>
    </main>
  );
}