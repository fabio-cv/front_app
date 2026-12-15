import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { ProcedureFilters } from "./procedure-filters";
import { ProcedureTable } from "./table-concursos";
import { CreateProcedureDrawer } from "./create-procedure-drawer";
import { ProcedureSidebar } from "./procedure-sidebar";
import "./status-cards.css";

type ProcedureSummary = {
  inicial: number;
  atoPublico: number;
  analisePropostas: number;
  adjudicacao: number;
};

const procedureStatuses: {
  label: string;
  key: keyof ProcedureSummary;
  tone: string;
}[] = [
  {
    label: "Inicial",
    key: "inicial",
    tone: "neutral",
  },
  {
    label: "Ato Público",
    key: "atoPublico",
    tone: "warning",
  },
  {
    label: "Análise de Propostas",
    key: "analisePropostas",
    tone: "primary",
  },
  {
    label: "Adjudicação",
    key: "adjudicacao",
    tone: "dark",
  },
];

export function ProcedureStatusCards() {
  const [summary, setSummary] = useState<ProcedureSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createdProcedure, setCreatedProcedure] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const apiUrl = import.meta.env.VITE_API_URL;

    async function loadSummary() {
      if (!apiUrl) {
        setError("A variável VITE_API_URL não está configurada.");
        return;
      }

      try {
        const response = await fetch(apiUrl+'/concursos/estados/count', { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`A API respondeu com o estado ${response.status}.`);
        }

        const data = await response.json();
        if (!isProcedureSummary(data)) {
          throw new Error(
            "Erro de validação: os dados da API não correspondem ao formato esperado.",
          );
        }

        setSummary(data);
        setError(null);
      } catch (requestError) {
        if (controller.signal.aborted) return;
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Não foi possível carregar os dados da API.",
        );
      }
    }

    void loadSummary();
    return () => controller.abort();
  }, []);

  return (
    <div className="procedure-workspace">
      <ProcedureSidebar selected={category} onSelect={(value) => {
        setCategory(value);
        setStatus("");
      }} />
      <main className="procedure-status-page">
      <section
        className="procedure-status"
        aria-label="Indicadores de estado dos procedimentos"
      >
        <div className="procedure-status__header">
          <div>
            <h1 className="procedure-status__title">Concursos</h1>
            <p className="procedure-status__description">Consulte e gira os procedimentos de contratação pública.</p>
          </div>
          <button className="procedure-status__new-button" type="button" onClick={() => setIsCreateOpen(true)}>
            <Plus size={16} aria-hidden="true" /> Adicionar concurso
          </button>
        </div>
        <div className="procedure-status__grid">
          {procedureStatuses.map(({ label, key, tone }) => (
            <article className="procedure-status-card" key={label}>
              <div className="procedure-status-card__metric">
                <h2 className="procedure-status-card__label">{label}</h2>
                <p
                  className={`procedure-status-card__count procedure-status-card__count--${tone}`}
                  aria-live="polite"
                >
                  {summary ? summary[key] : "—"}
                </p>
              </div>
            </article>
          ))}
        </div>
        <ProcedureFilters onSearchChange={setSearch} onTypeChange={setType} onStatusChange={(value) => { setStatus(value); setCategory(""); }} />
        <ProcedureTable search={search} type={type} status={status} category={category} createdProcedure={createdProcedure} />
        {error && (
          <p className="procedure-status__message" role="alert">
            {error}
          </p>
        )}
        {!summary && !error && (
          <p className="procedure-status__message" role="status">
            A carregar indicadores…
          </p>
        )}
      </section>
      <CreateProcedureDrawer open={isCreateOpen} onClose={() => setIsCreateOpen(false)} onCreated={(procedure) => {
        setCreatedProcedure(procedure);
        setIsCreateOpen(false);
      }} />
      </main>
    </div>
  );
}

function isProcedureSummary(data: unknown): data is ProcedureSummary {
  if (typeof data !== "object" || data === null) return false;

  return ["inicial", "atoPublico", "analisePropostas", "adjudicacao"].every(
    (key) => key in data && typeof data[key as keyof typeof data] === "number",
  );
}
