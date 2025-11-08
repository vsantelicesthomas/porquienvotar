import { useState } from "react";
import temasJson from "./data/temas.json";
import preguntasJson from "./data/cuestionario.json";
import Sidebar from "./components/Sidebar";
import Programa from "./components/Programa";
import Candidatos from "./components/Candidatos";
import Debates from "./components/Debates";
import Cuestionario from "./components/Cuestionario";

/** Tipos locales */
type Temas = Record<string, Record<string, string[]>>;
type MenuItem = "Candidatos" | "Temas" | "Debates" | "Cuestionario";

interface Pregunta {
  id: number;
  tema: string;
  pregunta: string;
  opciones: Record<string, string[]>;
}

function App() {
  const [activeMenu, setActiveMenu] = useState<MenuItem>("Candidatos");

  // casteamos las importaciones de JSON a los tipos correctos
  const temas = temasJson as unknown as Temas;
  const preguntas = preguntasJson as unknown as Pregunta[];

  const renderContent = () => {
    switch (activeMenu) {
      case "Candidatos":
        return <Candidatos />;
      case "Temas":
        return <Programa temas={temas} />;
      case "Debates":
        return <Debates />;
      case "Cuestionario":
        return <Cuestionario preguntas={preguntas} />;
      default:
        return <Candidatos />;
    }
  };

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar activeMenu={activeMenu} onMenuChange={setActiveMenu} />
      <main className="flex-1 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
