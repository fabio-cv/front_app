import { UserRound } from "lucide-react"
import "./navbar.css"

const navigationItems = [
  { label: "Procedimentos", href: "#procedimentos", active: true },
  { label: "Entidades", href: "#entidades" },
  { label: "Relatórios", href: "#relatorios" },
  { label: "Configurações", href: "#configuracoes" },
]

export function Navbar() {
  return (
    <header className="app-navbar">
      <div className="app-navbar__inner">
        <a className="app-navbar__brand" href="#inicio" aria-label="Gestão de Procedimentos — início">
          <span className="app-navbar__brand-mark" aria-hidden="true">GP</span>
          <span className="app-navbar__brand-copy">
            <span className="app-navbar__brand-name">Gestão de Procedimentos</span>
            <span className="app-navbar__brand-subtitle">Administração Pública</span>
          </span>
        </a>

        <nav className="app-navbar__navigation" aria-label="Navegação principal">
          {navigationItems.map(({ label, href, active }) => (
            <a
              className={`app-navbar__link${active ? " app-navbar__link--active" : ""}`}
              href={href}
              key={label}
              aria-current={active ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="app-navbar__actions">
          <span className="app-navbar__unit">
            <span className="app-navbar__unit-indicator" aria-hidden="true" />
            Unidade de Compras
          </span>
          <span className="app-navbar__divider" aria-hidden="true" />
          <button className="app-navbar__profile" type="button" aria-label="Perfil do utilizador">
            <UserRound aria-hidden="true" size={17} strokeWidth={2} />
          </button>
        </div>
      </div>
    </header>
  )
}
