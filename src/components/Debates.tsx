interface Articulo {
  url: string;
  titulo: string;
}

interface Debate {
  id: string;
  title: string;
  date: string;
  youtubeUrl: string;
  summary: string;
  articulos: Articulo[];
}

const debates: Debate[] = [
  {
    id: "1",
    title: "Debate Presidencial ARCHI",
    date: "2025",
    youtubeUrl: "https://www.youtube.com/watch?v=fr5crjKjBDs",
    summary: "Debate presidencial organizado por ARCHI donde los candidatos presentaron sus propuestas.",
    articulos: [
      {
        url: "https://www.latercera.com/politica/noticia/radiografia-del-debate-presidencial-candidatos-al-pizarron/",
        titulo: "La Tercera - Radiografía del debate presidencial"
      },
      {
        url: "https://www.bloomberglinea.com/latinoamerica/chile/que-paso-en-el-debate-presidencial-de-chile-de-este-4-de-noviembre/",
        titulo: "Bloomberg Línea - ¿Qué pasó en el debate presidencial?"
      },
      {
        url: "https://www.pauta.cl/actualidad/2025/11/04/tension-y-golpes-cruzados-en-el-primer-debate-archi-kast-endurece-su-discurso-en-seguridad-y-matthei-releva-la-experiencia.html",
        titulo: "PAUTA - Tensión y golpes cruzados en el primer debate ARCHI"
      }
    ]
  },
  {
    id: "2",
    title: "Debate Presidencial Chilevisión",
    date: "2025",
    youtubeUrl: "https://www.youtube.com/watch?v=Y_PErrCc_WA",
    summary: "Debate presidencial transmitido por Chilevisión con los candidatos presidenciales.",
    articulos: [
      {
        url: "https://www.chilevision.cl/noticias/nacional/estos-fueron-los-cinco-momentos-mas-destacados-del-debate-presidencial-2025",
        titulo: "Chilevisión - Los cinco momentos más destacados"
      },
      {
        url: "https://elpais.com/chile/2025-09-11/los-choques-entre-kast-y-jara-marcan-el-primer-debate-presidencial-a-dos-meses-de-la-eleccion.html",
        titulo: "El País - Los choques entre Kast y Jara marcan el debate"
      },
      {
        url: "https://www.emol.com/noticias/Nacional/2025/09/10/1177557/tiempo-real-debate-presidencial.html",
        titulo: "Emol - Debate presidencial en tiempo real"
      }
    ]
  },
  {
    id: "3",
    title: "Debate Presidencial Teletrece",
    date: "2025",
    youtubeUrl: "https://www.youtube.com/watch?v=MTA-SrVtFjM",
    summary: "Debate presidencial organizado por Teletrece con los candidatos presidenciales.",
    articulos: [
      {
        url: "https://www.13.cl/programas/entretencion/canal-13/asi-fue-el-debate-presidencial-exclusivo-del-13-lidero-en-sintonia",
        titulo: "Canal 13 - Así fue el debate presidencial exclusivo"
      },
      {
        url: "https://www.latercera.com/videos/noticia/lo-que-tienes-que-saber-quien-gano-el-debate-presidencial/",
        titulo: "La Tercera - Lo que tienes que saber: ¿quién ganó el debate?"
      },
      {
        url: "https://www.adnradio.cl/2025/10/26/debate-presidencial-de-canal-13-en-vivo-mejores-momentos-y-propuestas-de-jara-kast-kaiser-matthei-en-directo/",
        titulo: "ADN Radio - Debate presidencial: mejores momentos y propuestas"
      }
    ]
  },
  {
    id: "4",
    title: "Debate Presidencial ENADE",
    date: "2025",
    youtubeUrl: "https://www.youtube.com/watch?v=8IKS8S9RpBQ",
    summary: "Debate presidencial en el marco del Encuentro Nacional de Empresarios (ENADE).",
    articulos: [
      {
        url: "https://www.bloomberglinea.com/latinoamerica/chile/resumen-del-debate-enade-intervenciones-de-jara-a-kast/",
        titulo: "Bloomberg Línea - Resumen del debate ENADE"
      },
      {
        url: "https://www.biobiochile.cl/noticias/nacional/chile/2025/10/14/sin-grandes-polemicas-se-desarrollo-panel-presidencial-en-enade-2025-carecio-de-tension-dijo-me-o.shtml",
        titulo: "BioBioChile - Panel presidencial en ENADE 2025"
      },
      {
        url: "https://www.latercera.com/politica/noticia/enade-2025-este-martes-gabriel-boric-la-contralora-general-y-los-presidenciales-estan-en-el-foro-empresarial/",
        titulo: "La Tercera - ENADE 2025: presidenciales en el foro empresarial"
      }
    ]
  }
];

export default function Debates() {
  const extractVideoId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    return match ? match[1] : null;
  };

  return (
    <div className="p-8 bg-gradient-to-br from-white via-blue-50 to-white min-h-full">
      <h2 className="text-4xl font-bold mb-8 text-[var(--chile-blue)]">Debates</h2>
      <div className="space-y-6 max-w-5xl">
        {debates.map((debate) => {
          const videoId = extractVideoId(debate.youtubeUrl);
          const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}` : null;

          return (
            <div
              key={debate.id}
              className="bg-white border-2 border-[var(--chile-blue)] rounded-lg p-6 shadow-lg hover:border-[var(--chile-red)] transition-all"
            >
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-[var(--chile-blue)] mb-2">
                  {debate.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3">{debate.date}</p>
                <p className="text-[var(--chile-blue)] mb-4">{debate.summary}</p>
              </div>

              {embedUrl && (
                <div className="mb-6">
                  <div className="relative w-full pb-[56.25%] h-0 overflow-hidden rounded-lg">
                    <iframe
                      className="absolute top-0 left-0 w-full h-full"
                      src={embedUrl}
                      title={debate.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              )}

              {!embedUrl && (
                <div className="mb-6">
                  <a
                    href={debate.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-[var(--chile-red)] text-white rounded-lg hover:bg-[var(--chile-blue)] transition-colors"
                  >
                    Ver en YouTube
                  </a>
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-xl font-semibold text-[var(--chile-red)] mb-4">
                  Análisis en Medios
                </h4>
                <div className="space-y-3">
                  {debate.articulos.map((articulo, index) => (
                    <a
                      key={index}
                      href={articulo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-gray-50 border-l-4 border-[var(--chile-blue)] p-4 rounded-r-lg hover:bg-blue-50 hover:border-[var(--chile-red)] transition-all"
                    >
                      <p className="text-[var(--chile-blue)] font-semibold hover:text-[var(--chile-red)] transition-colors">
                        {articulo.titulo} →
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

