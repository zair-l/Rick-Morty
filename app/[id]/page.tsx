import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RMCharacter, RMResponse } from "../../types/rickAndMorty";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const res = await fetch("https://rickandmortyapi.com/api/character");
  const data: RMResponse = await res.json();
  return data.results.map((char) => ({ id: char.id.toString() }));
}

async function getCharacter(id: string): Promise<RMCharacter> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { revalidate: 864000 }, 
  });

  if (!res.ok) notFound();
  return res.json();
}

export default async function CharacterDetail({ params }: Props) {
  const { id } = await params;
  const character = await getCharacter(id);

  return (
    <div className="min-h-screen bg-slate-900 p-8 flex items-center justify-center">
      <div className="max-w-4xl w-full bg-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-700">
        <div className="w-full md:w-1/2">
          <Image src={character.image} alt={character.name} width={500} height={500} className="w-full h-full object-cover" priority />
        </div>
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">{character.name}</h1>
            <p className="text-xl font-bold flex items-center gap-2 mb-6 text-gray-300">
              <span className={`w-4 h-4 rounded-full ${character.status === 'Alive' ? 'bg-green-400' : character.status === 'Dead' ? 'bg-red-500' : 'bg-gray-400'}`}></span>
              {character.status} - {character.species}
            </p>
            <div className="space-y-4 text-gray-300">
              <div>
                <span className="block text-slate-500 text-sm font-semibold uppercase">Género</span>
                <span className="text-lg">{character.gender}</span>
              </div>
              <div>
                <span className="block text-slate-500 text-sm font-semibold uppercase">Ubicación</span>
                <span className="text-lg">{character.location.name}</span>
              </div>
              <div>
                <span className="block text-slate-500 text-sm font-semibold uppercase">Origen</span>
                <span className="text-lg">{character.origin.name}</span>
              </div>
            </div>
          </div>
          <Link href="/" className="mt-8 inline-block bg-green-500 hover:bg-green-600 text-slate-900 font-bold py-3 px-6 rounded-lg transition text-center">
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}