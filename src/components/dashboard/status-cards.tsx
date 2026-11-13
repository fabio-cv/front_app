import "./status-cards.css"

const procedureStatuses = [
  {
    label: "Inicial",
    count: 6,
    tone: "neutral",
  },
  {
    label: "Ato Público",
    count: 3,
    tone: "warning",
  },
  {
    label: "Análise de Propostas",
    count: 8,
    tone: "primary",
  },
  {
    label: "Adjudicação",
    count: 4,
    tone: "dark",
  },
] as const

export function ProcedureStatusCards() {
  return (
    <main className="procedure-status-page">
      <section className="procedure-status" aria-label="Indicadores de estado dos procedimentos">
        <div className="procedure-status__grid">
          {procedureStatuses.map(({ label, count, tone }) => (
            <article className="procedure-status-card" key={label}>
              <div className="procedure-status-card__metric">
                <h2 className="procedure-status-card__label">{label}</h2>
                <p className={`procedure-status-card__count procedure-status-card__count--${tone}`}>
                  {count}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
