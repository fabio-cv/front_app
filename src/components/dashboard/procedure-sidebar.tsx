import { useEffect, useState } from "react";
import listIcon from "../icons/menu.png";
import "./procedure-sidebar.css";

const sections = [
  { id: "open", label: "Concursos abertos" },
  { id: "paused", label: "Concursos em pausa" },
  { id: "cancelled", label: "Cancelados" },
  { id: "completed", label: "Concluídos" },
];

type Props = { selected: string; onSelect: (section: string) => void };

export function ProcedureSidebar({ selected, onSelect }: Props) {
  const [collapsed, setCollapsed] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 760px)").matches);
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 760px)");
    const syncCollapsed = (event: MediaQueryListEvent) => setCollapsed(event.matches);
    mobile.addEventListener("change", syncCollapsed);
    return () => mobile.removeEventListener("change", syncCollapsed);
  }, []);
  return (
    <aside className={`procedure-sidebar${collapsed ? " procedure-sidebar--collapsed" : ""}`} aria-label="Categorias de concursos">
      <div className="procedure-sidebar__top">
        {!collapsed && <div className="procedure-sidebar__heading">Tramitação</div>}
        <button className="procedure-sidebar__toggle" type="button" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? "Abrir barra lateral" : "Fechar barra lateral"} aria-expanded={!collapsed}>
          <span className="procedure-sidebar__menu-icon"><img src={listIcon} alt="" /></span>
        </button>
      </div>
      <nav className="procedure-sidebar__nav" aria-label="Filtrar concursos por categoria">
        {sections.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={`procedure-sidebar__item${selected === id ? " procedure-sidebar__item--active" : ""}`}
            aria-pressed={selected === id}
            onClick={() => onSelect(selected === id ? "" : id)}
          >
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
