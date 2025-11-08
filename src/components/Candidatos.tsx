import temasJson from "../data/temas.json";
// Import candidate images from assets
import mattheiImage from "../assets/matthei.jpg";
import parisiImage from "../assets/parisi.jpg";
import kastImage from "../assets/kast.jpg";
import jaraImage from "../assets/jara.jpg";
import artesImage from "../assets/artes.jpg";
import meoImage from "../assets/meo.jpg";
import kaiserImage from "../assets/kaiser.jpg";
import mayneNichollsImage from "../assets/mayne-nicholls.jpg";

type Temas = Record<string, Record<string, string[]>>;

interface CandidatoInfo {
  nombre: string;
  partidos: string[];
  website: string;
  imagen?: string;
  propuestasPrincipales: string[];
}

const temas = temasJson as unknown as Temas;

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

// Extract unique candidate names and sort by ballot number
const getCandidatos = (): string[] => {
  const candidatosSet = new Set<string>();
  Object.values(temas).forEach((temaData) => {
    Object.keys(temaData).forEach((candidato) => {
      candidatosSet.add(candidato);
    });
  });
  return Array.from(candidatosSet).sort((a, b) => {
    const numA = candidatoNumeros[a] || 999;
    const numB = candidatoNumeros[b] || 999;
    return numA - numB;
  });
};

// Get main proposals for a candidate (first proposal from each tema)
const getPropuestasPrincipales = (nombre: string): string[] => {
  const propuestas: string[] = [];
  Object.values(temas).forEach((temaData) => {
    if (temaData[nombre] && temaData[nombre].length > 0) {
      propuestas.push(temaData[nombre][0]);
    }
  });
  return propuestas.slice(0, 5); // Limit to 5 main proposals
};

// Candidate information (parties and websites - to be filled in)
const candidatosInfo: Record<string, Omit<CandidatoInfo, "nombre" | "propuestasPrincipales">> = {
  "Evelyn Matthei": {
    partidos: ["UDI", "Renovación Nacional"],
    website: "https://evelynmatthei.cl/",
    imagen: mattheiImage
  },
  "Franco Parisi": {
    partidos: ["Partido de la Gente"],
    website: "https://parisipresidente.cl/",
    imagen: parisiImage
  },
  "José Antonio Kast": {
    partidos: ["Partido Republicano", "Partido Social Cristiano"],
    website: "https://kast.cl/",
    imagen: kastImage
  },
  "Jeanette Jara": {
    partidos: ["Partido Comunista", "Frente Amplio"],
    website: "https://jeannettejara.cl/",
    imagen: jaraImage
  },
  "Eduardo Artés": {
    partidos: ["Partido Comunista (Acción Proletaria)"],
    website: "https://artes2026.cl/",
    imagen: artesImage
  },
  "Marco Enríquez-Ominami (ME-O)": {
    partidos: ["Partido Progresista"],
    website: "https://marcoenriquezominami.cl/",
    imagen: meoImage
  },
  "Johannes Kaiser": {
    partidos: ["Partido Nacional Liberal"],
    website: "https://www.instagram.com/joukaiser/?hl=es",
    imagen: kaiserImage
  },
  "Harold Mayne-Nicholls": {
    partidos: ["Independiente"],
    website: "https://www.haroldpresidente.cl/",
    imagen: mayneNichollsImage
  }
};

export default function Candidatos() {
  const candidatos = getCandidatos();

  return (
    <div className="p-8 bg-gradient-to-br from-white via-blue-50 to-white min-h-full">
      <h2 className="text-4xl font-bold mb-8 text-[var(--chile-blue)]">Candidatos Presidenciales</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {candidatos.map((nombre) => {
          const info = candidatosInfo[nombre] || {
            partidos: ["Independiente"],
            website: "#",
            imagen: undefined
          };
          const propuestas = getPropuestasPrincipales(nombre);

          return (
            <div
              key={nombre}
              className="bg-white border-2 border-[var(--chile-blue)] rounded-lg p-6 shadow-lg hover:border-[var(--chile-red)] hover:shadow-xl transition-all"
            >
              <div className="flex items-start gap-4 mb-4">
                {info.imagen ? (
                  <img
                    src={info.imagen}
                    alt={nombre}
                    className="w-24 h-24 rounded-full object-cover border-2 border-[var(--chile-blue)]"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gray-200 border-2 border-[var(--chile-blue)] flex items-center justify-center">
                    <span className="text-2xl text-gray-400">📷</span>
                  </div>
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-3xl font-bold text-[var(--chile-red)]">
                      {candidatoNumeros[nombre] || "?"}
                    </span>
                    <h3 className="text-2xl font-bold text-[var(--chile-blue)]">
                      {nombre}
                    </h3>
                  </div>
                  <div className="mb-2">
                    <p className="text-sm font-semibold text-gray-600 mb-1">Partidos que apoyan:</p>
                    <div className="flex flex-wrap gap-2">
                      {info.partidos.map((partido, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-[var(--chile-blue)] text-white text-xs rounded-full"
                        >
                          {partido}
                        </span>
                      ))}
                    </div>
                  </div>
                  {info.website && info.website !== "#" && (
                    <a
                      href={info.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--chile-red)] hover:text-[var(--chile-blue)] text-sm font-semibold inline-flex items-center gap-1"
                    >
                      Visitar sitio web →
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <h4 className="text-lg font-semibold text-[var(--chile-red)] mb-3">
                  Propuestas Principales
                </h4>
                <ul className="space-y-2">
                  {propuestas.map((propuesta, index) => (
                    <li
                      key={index}
                      className="text-gray-700 pl-4 border-l-4 border-[var(--chile-blue)] text-sm"
                    >
                      {propuesta}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

