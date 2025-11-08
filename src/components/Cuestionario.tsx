import { useState } from "react";
// Import candidate images from assets
import mattheiImage from "../assets/matthei.jpg";
import parisiImage from "../assets/parisi.jpg";
import kastImage from "../assets/kast.jpg";
import jaraImage from "../assets/jara.jpg";
import artesImage from "../assets/artes.jpg";
import meoImage from "../assets/meo.jpg";
import kaiserImage from "../assets/kaiser.jpg";
import mayneNichollsImage from "../assets/mayne-nicholls.jpg";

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

// Candidate images mapping
const candidatoImagenes: Record<string, string> = {
  "Evelyn Matthei": mattheiImage,
  "Franco Parisi": parisiImage,
  "José Antonio Kast": kastImage,
  "Jeanette Jara": jaraImage,
  "Eduardo Artés": artesImage,
  "Marco Enríquez-Ominami (ME-O)": meoImage,
  "Johannes Kaiser": kaiserImage,
  "Harold Mayne-Nicholls": mayneNichollsImage
};

interface Pregunta {
  id: number;
  tema: string;
  pregunta: string;
  opciones: Record<string, string[]>;
}

interface CuestionarioProps {
  preguntas: Pregunta[];
}

export default function Cuestionario({ preguntas }: CuestionarioProps) {
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const [resultado, setResultado] = useState<Array<[string, number]> | null>(null);

  const handleSelect = (tema: string, opcion: string) => {
    setRespuestas((prev) => ({ ...prev, [tema]: opcion }));
  };

  const calcularResultado = () => {
    const puntajes: Record<string, number> = {};
    
    // Count votes for each candidate based on selected options
    Object.entries(respuestas).forEach(([tema, opcionSeleccionada]) => {
      const pregunta = preguntas.find((p) => p.tema === tema);
      if (pregunta && pregunta.opciones[opcionSeleccionada]) {
        const candidatos = pregunta.opciones[opcionSeleccionada];
        candidatos.forEach((candidato) => {
          puntajes[candidato] = (puntajes[candidato] || 0) + 1;
        });
      }
    });

    // Sort candidates by score (descending)
    const resultadosOrdenados = Object.entries(puntajes)
      .sort((a, b) => b[1] - a[1])
      .map(([candidato, puntaje]) => [candidato, puntaje] as [string, number]);
    
    setResultado(resultadosOrdenados.length > 0 ? resultadosOrdenados : null);
  };

  if (resultado) {
    const ganador = resultado[0];
    const maxPuntaje = ganador[1];
    const candidatosGanadores = resultado.filter(([, puntaje]) => puntaje === maxPuntaje);

    return (
      <div className="p-8 bg-gradient-to-br from-white via-blue-50 to-white min-h-full">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border-4 border-[var(--chile-blue)] rounded-lg p-8 shadow-xl mb-6">
            <h2 className="text-3xl font-bold text-[var(--chile-blue)] mb-2 text-center">
              ¡Tu candidato más afín es {candidatosGanadores.length === 1 ? ganador[0] : "varios candidatos"}! 🎉
            </h2>
            {candidatosGanadores.length > 1 && (
              <p className="text-center text-gray-600 mb-4">
                Tienes la misma afinidad con {candidatosGanadores.length} candidatos
              </p>
            )}
          </div>

          <div className="bg-white border-2 border-[var(--chile-blue)] rounded-lg p-6 shadow-lg">
            <h3 className="text-2xl font-bold text-[var(--chile-red)] mb-6 text-center">
              Resultados Completos
            </h3>
            <div className="space-y-4">
              {resultado.map(([candidato, puntaje]) => {
                const porcentaje = Math.round((puntaje / preguntas.length) * 100);
                const esGanador = puntaje === maxPuntaje;
                
                return (
                  <div
                    key={candidato}
                    className={`p-4 rounded-lg border-2 ${
                      esGanador
                        ? "border-[var(--chile-red)] bg-red-50"
                        : "border-[var(--chile-blue)] bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-4">
                        {candidatoImagenes[candidato] ? (
                          <img
                            src={candidatoImagenes[candidato]}
                            alt={candidato}
                            className="w-16 h-16 rounded-full object-cover border-2 border-[var(--chile-blue)]"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-full bg-gray-200 border-2 border-[var(--chile-blue)] flex items-center justify-center">
                            <span className="text-xl text-gray-400">📷</span>
                          </div>
                        )}
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-bold text-[var(--chile-red)]">
                            {candidatoNumeros[candidato] || "?"}
                          </span>
                          <span className={`text-lg font-semibold ${esGanador ? "text-[var(--chile-red)]" : "text-[var(--chile-blue)]"}`}>
                            {candidato}
                          </span>
                          {esGanador && (
                            <span className="px-2 py-1 bg-[var(--chile-red)] text-white text-xs rounded-full font-bold">
                              GANADOR
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-[var(--chile-blue)]">
                          {puntaje}/{preguntas.length}
                        </span>
                        <p className="text-sm text-gray-600">{porcentaje}% de afinidad</p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                      <div
                        className={`h-3 rounded-full transition-all ${
                          esGanador ? "bg-[var(--chile-red)]" : "bg-[var(--chile-blue)]"
                        }`}
                        style={{ width: `${porcentaje}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-center mt-6">
            <button
              className="bg-[var(--chile-red)] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[var(--chile-blue)] transition-colors shadow-lg text-lg"
              onClick={() => {
                setRespuestas({});
                setResultado(null);
              }}
            >
              Reintentar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const todasRespondidas = preguntas.length === Object.keys(respuestas).length;

  return (
    <div className="p-8 bg-gradient-to-br from-white via-blue-50 to-white min-h-full">
      <h2 className="text-4xl font-bold mb-4 text-[var(--chile-blue)]">Cuestionario de Afinidad Presidencial</h2>
      <p className="text-lg text-gray-700 mb-8">
        Responde las siguientes preguntas para descubrir qué candidato se alinea mejor con tus ideas
      </p>
      <div className="space-y-6 max-w-4xl">
        {preguntas.map((p) => (
          <div key={p.id} className="bg-white border-2 border-[var(--chile-blue)] rounded-lg p-6 shadow-md">
            <div className="flex items-start gap-3 mb-4">
              <span className="text-2xl font-bold text-[var(--chile-red)] flex-shrink-0">
                {p.id}.
              </span>
              <h3 className="font-semibold text-lg text-[var(--chile-blue)] flex-1">{p.pregunta}</h3>
            </div>
            <div className="space-y-2 ml-8">
              {Object.entries(p.opciones).map(([textoOpcion]) => (
                <label
                  key={textoOpcion}
                  className={`block p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    respuestas[p.tema] === textoOpcion
                      ? "border-[var(--chile-red)] bg-[var(--chile-red)] text-white font-medium"
                      : "border-[var(--chile-blue)] text-[var(--chile-blue)] hover:bg-[var(--chile-blue)] hover:text-white"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name={p.tema}
                      value={textoOpcion}
                      onChange={() => handleSelect(p.tema, textoOpcion)}
                      checked={respuestas[p.tema] === textoOpcion}
                      className="mt-1 flex-shrink-0"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{textoOpcion}</p>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        ))}
        <div className="flex justify-center mt-8">
          <button
            onClick={calcularResultado}
            disabled={!todasRespondidas}
            className={`px-8 py-3 rounded-lg font-semibold transition-colors shadow-lg text-lg ${
              todasRespondidas
                ? "bg-[var(--chile-blue)] text-white hover:bg-[var(--chile-red)] cursor-pointer"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            {todasRespondidas ? "Ver resultado" : `Responde todas las preguntas (${Object.keys(respuestas).length}/${preguntas.length})`}
          </button>
        </div>
      </div>
    </div>
  );
}
