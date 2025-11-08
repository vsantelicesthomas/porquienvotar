
type MenuItem = "Candidatos" | "Temas" | "Debates" | "Cuestionario";

interface SidebarProps {
  activeMenu: MenuItem;
  onMenuChange: (menu: MenuItem) => void;
}

export default function Sidebar({ activeMenu, onMenuChange }: SidebarProps) {
  const menuItems: MenuItem[] = ["Candidatos", "Temas", "Debates", "Cuestionario"];

  return (
    <div className="w-64 min-h-screen p-6 border-r-4 shadow-lg bg-[var(--chile-blue)] border-[var(--chile-red)]">
      <h1 className="text-3xl font-bold mb-8 text-center text-white">
        PorQuienVotar 🇨🇱
      </h1>
      <nav className="space-y-3">
        {menuItems.map((item) => (
          <button
            key={item}
            onClick={() => onMenuChange(item)}
            className={`w-full text-left px-5 py-4 rounded-lg transition-all duration-200 font-medium ${
              activeMenu === item
                ? "bg-[var(--chile-red)] text-white shadow-lg transform scale-105"
                : "bg-white text-[var(--chile-blue)] hover:bg-[var(--chile-red)] hover:text-white hover:shadow-md"
            }`}
          >
            {item}
          </button>
        ))}
      </nav>
    </div>
  );
}

