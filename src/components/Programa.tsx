import { useState } from "react";
import Propuestas from "./Propuestas";

type Temas = Record<string, Record<string, string[]>>;

interface ProgramaProps {
  temas: Temas;
}

export default function Programa({ temas }: ProgramaProps) {
  const [temaSeleccionado, setTemaSeleccionado] = useState<string | null>(null);

  if (temaSeleccionado) {
    return (
      <Propuestas
        tema={temaSeleccionado}
        propuestas={temas}
        onBack={() => setTemaSeleccionado(null)}
      />
    );
  }

  return (
    <div className="p-8 bg-gradient-to-br from-white via-blue-50 to-white min-h-full">
      <h2 className="text-4xl font-bold mb-4 text-[var(--chile-blue)]">Temas</h2>
      <p className="text-lg text-gray-700 mb-8">
        Presiona un tema para ver las propuestas de cada candidato
      </p>
      <div className="space-y-4">
        {Object.keys(temas).map((tema) => (
          <button
            key={tema}
            onClick={() => setTemaSeleccionado(tema)}
            className="w-full p-5 bg-white border-2 border-[var(--chile-blue)] rounded-lg hover:border-[var(--chile-red)] hover:bg-[var(--chile-red)] transition-all shadow-md hover:shadow-xl text-left group"
          >
            <h3 className="text-xl font-semibold text-[var(--chile-blue)] group-hover:text-white transition-colors">
              {tema.charAt(0).toUpperCase() + tema.slice(1)}
            </h3>
          </button>
        ))}
      </div>
    </div>
  );
}

