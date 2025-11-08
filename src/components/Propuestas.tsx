// Ballot numbers for each candidate
const candidatoNumeros: Record<string, number> = {
  "Franco Parisi": 1,
  "Jeanette Jara": 2,
  "Marco Enríquez-Ominami (ME-O)": 3,
  "Johannes Kaiser": 4,
  "José Antonio Kast": 5,
  "Eduardo Artés": 6,
  "Evelyn Matthei": 7,
  "Harold Mayne-Nicholls": 8
};

interface PropuestasProps {
  tema: string;
  propuestas: Record<string, Record<string, string[]>>;
  onBack: () => void;
}

export default function Propuestas({
  tema,
  propuestas,
  onBack,
}: PropuestasProps) {
  const temaData = propuestas[tema];

  // Sort candidates by ballot number
  const candidatosOrdenados = Object.entries(temaData).sort(([a], [b]) => {
    const numA = candidatoNumeros[a] || 999;
    const numB = candidatoNumeros[b] || 999;
    return numA - numB;
  });

  return (
    <div className="p-8 bg-gradient-to-br from-white via-blue-50 to-white min-h-full">
      <button
        onClick={onBack}
        className="text-[var(--chile-blue)] hover:text-[var(--chile-red)] font-semibold mb-6 inline-flex items-center transition-colors"
      >
        ← Volver a temas
      </button>
      <h2 className="text-4xl font-bold mb-8 text-[var(--chile-blue)]">
        {tema.charAt(0).toUpperCase() + tema.slice(1)}
      </h2>
      <div className="space-y-6">
        {candidatosOrdenados.map(([candidato, conceptos]) => (
          <div key={candidato} className="bg-white border-2 border-[var(--chile-blue)] rounded-lg p-6 shadow-lg hover:border-[var(--chile-red)] hover:shadow-xl transition-all">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b-2 border-[var(--chile-blue)]">
              <span className="text-2xl font-bold text-[var(--chile-red)]">
                {candidatoNumeros[candidato] || "?"}
              </span>
              <h3 className="text-xl font-semibold text-[var(--chile-red)]">
                {candidato}
              </h3>
            </div>
            <ul className="space-y-3">
              {conceptos.map((concepto, index) => (
                <li key={index} className="text-[var(--chile-blue)] pl-4 border-l-4 border-[var(--chile-red)]">
                  {concepto}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
