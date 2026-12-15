import { useEffect, useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";
import { ProcedureDetailsDrawer } from "./procedure-details-drawer";
import "./table-concursos.css";

type Procedure = Record<string, unknown>;
type ProcedureTableProps = { search: string; type: string; status: string; category?: string; createdProcedure?: Procedure | null };
const PAGE_SIZE = 7;
const API_PAGE_LIMIT = 500;

const field = (item: Procedure, ...keys: string[]) => {
  for (const key of keys) {
    const value = item[key];
    if (typeof value === "string" || typeof value === "number")
      return String(value);
  }
  return "—";
};

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function procedureType(item: Procedure) {
  return field(item, "tipo_procedimento");
}

function typeMatches(value: string, filter: string) {
  if (!filter) return true;
  const normalized = normalize(value);
  return filter === "cp"
    ? normalized.includes("public")
    : filter === "cr"
      ? normalized.includes("restrit")
      : normalized.includes("ajuste") || normalized.includes("direto");
}

function categoryMatches(value: string, category: string) {
  if (!category) return true;
  const normalized = normalize(value);
  const closed = /paus|suspens|cancel|anulad|revogad|desert|conclu|adjudic|encerrad|finaliz/;
  if (category === "paused") return /paus|suspens/.test(normalized);
  if (category === "cancelled") return /cancel|anulad|revogad|desert/.test(normalized);
  if (category === "completed") return /conclu|adjudic|encerrad|finaliz/.test(normalized);
  if (category === "open") return !closed.test(normalized);
  return true;
}


function typeStyle(value: string) {
  const normalized = normalize(value);
  return normalized.includes("restrit")
    ? "restricted"
    : normalized.includes("ajuste")
      ? "direct"
      : "public";
}

function statusStyle(value: string) {
  const normalized = normalize(value);
  return normalized.includes("ato")
    ? "warning"
    : normalized.includes("analise")
      ? "analysis"
      : normalized.includes("adjudic")
        ? "award"
        : "initial";
}

function formatDate(value: string) {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return value || "—";
  return new Intl.DateTimeFormat("pt-PT", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
    .format(date)
    .replaceAll(".", "");
}

function getRows(data: unknown): Procedure[] {
  if (Array.isArray(data))
    return data.filter(
      (item): item is Procedure => typeof item === "object" && item !== null,
    );
  if (typeof data === "object" && data !== null) {
    const response = data as Record<string, unknown>;
    for (const key of ["content", "data", "concursos", "items", "results"]) {
      if (Array.isArray(response[key])) return getRows(response[key]);
    }
  }
  return [];
}

export function ProcedureTable({ search, type, status, category = "", createdProcedure }: ProcedureTableProps) {
  const [procedures, setProcedures] = useState<Procedure[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [selectedProcedure, setSelectedProcedure] = useState<Procedure | null>(null);

  useEffect(() => {
    if (!createdProcedure) return;
    setProcedures((current) => [createdProcedure, ...current.filter((item) =>
      field(item, "codigo_procedimento") !== field(createdProcedure, "codigo_procedimento"),
    )]);
    setPage(0);
  }, [createdProcedure]);

  useEffect(() => {
    const controller = new AbortController();
    const apiUrl = import.meta.env.VITE_API_URL;
    async function load() {
      if (!apiUrl) {
        setError("A variável VITE_API_URL não está configurada.");
        setLoading(false);
        return;
      }
      try {
        const allRows: Procedure[] = [];
        let offset = 0;

        while (true) {
          const response = await fetch(
            `${apiUrl}/concursos?limit=${API_PAGE_LIMIT}&offset=${offset}`,
            { signal: controller.signal },
          );

          if (!response.ok)
            throw new Error(`A API respondeu com o estado ${response.status}.`);

          const rows = getRows(await response.json());
          allRows.push(...rows);
          if (rows.length < API_PAGE_LIMIT) break;
          offset += rows.length;
        }

        setProcedures(allRows);
        setError(null);
      } catch (requestError) {
        if (controller.signal.aborted) return;
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Não foi possível carregar os concursos.",
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  const filtered = useMemo(
    () =>
      procedures
        .filter((item) => {
          const title = field(item, "titulo");
          const code = field(item, "codigo_procedimento");
          const itemStatus = field(item, "estado_atual");
          return (
            normalize(`${title} ${code}`).includes(normalize(search.trim())) &&
            typeMatches(procedureType(item), type) &&
            categoryMatches(itemStatus, category) &&
            (!status ||
              normalize(itemStatus).includes(
                normalize(
                  status === "ato"
                    ? "Ato Público"
                    : status === "analise"
                      ? "Análise"
                      : status,
                ),
              ))
          );
        })
        .sort((a, b) => {
          const dateA = Date.parse(field(a, "data_publicacao"));
          const dateB = Date.parse(field(b, "data_publicacao"));
          return (
            (Number.isNaN(dateB) ? 0 : dateB) -
            (Number.isNaN(dateA) ? 0 : dateA)
          );
        }),
    [procedures, search, type, status, category],
  );
  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  useEffect(() => setPage(0), [search, type, status, category]);

  return (
    <section className="procedure-table" aria-label="Lista de concursos">
      <div className="procedure-table__scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Código</th>
              <th scope="col">Título</th>
              <th scope="col">Tipo Procedimento</th>
              <th scope="col">Publicação</th>
              <th scope="col">Estado</th>
              <th className="procedure-table__actions-heading" scope="col">
                Ações
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item, index) => {
              const code = field(item, "codigo_procedimento");
              const title = field(item, "titulo");
              const detail = field(item);
              const itemType = procedureType(item);
              const itemStatus = field(item, "estado_atual");
              const hasStatus = itemStatus !== "—";
              const published = field(item, "data_publicacao");
              return (
                <tr key={`${code}-${index}`}>
                  <td className="procedure-table__code">{code}</td>
                  <td className="procedure-table__title">
                    <span>{title}</span>
                    {detail !== "—" && <small>{detail}</small>}
                  </td>
                  <td>
                    <span
                      className={`procedure-table__pill procedure-table__type--${typeStyle(itemType)}`}
                    >
                      {itemType}
                    </span>
                  </td>
                  <td className="procedure-table__date">
                    {formatDate(published)}
                  </td>
                  <td>
                    <span
                      className={`procedure-table__pill procedure-table__status--${hasStatus ? statusStyle(itemStatus) : "missing"}`}
                    >
                      {hasStatus ? itemStatus : "Por definir"}
                    </span>
                  </td>
                  <td className="procedure-table__action">
                    <button type="button" onClick={() => setSelectedProcedure(item)}>
                      Abrir ficha <ChevronRight size={15} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              );
            })}
            {!loading && filtered.length === 0 && (
              <tr>
                <td className="procedure-table__empty" colSpan={6}>
                  {error ||
                    "Não foram encontrados concursos para estes filtros."}
                </td>
              </tr>
            )}
            {loading && (
              <tr>
                <td className="procedure-table__empty" colSpan={6}>
                  A carregar concursos…
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <footer className="procedure-table__footer">
        <span>
          A mostrar{" "}
          <strong>
            {filtered.length === 0 ? 0 : page * PAGE_SIZE + 1}–
            {Math.min((page + 1) * PAGE_SIZE, filtered.length)}
          </strong>{" "}
          de <strong>{filtered.length}</strong> concursos
        </span>
        <nav
          className="procedure-table__pagination"
          aria-label="Paginação dos concursos"
        >
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(0, current - 1))}
            disabled={page === 0}
          >
            Anterior
          </button>
          <span>
            Página {pageCount === 0 ? 0 : page + 1} de {pageCount}
          </span>
          <button
            type="button"
            onClick={() =>
              setPage((current) => Math.min(pageCount - 1, current + 1))
            }
            disabled={page >= pageCount - 1}
          >
            Seguinte
          </button>
        </nav>
      </footer>
      <ProcedureDetailsDrawer
        procedure={selectedProcedure}
        onClose={() => setSelectedProcedure(null)}
        onUpdated={(updated) => {
          const originalCode = field(selectedProcedure ?? {}, "codigo_procedimento", "id");
          setProcedures((current) => current.map((item) =>
            field(item, "codigo_procedimento", "id") === originalCode ? updated : item,
          ));
          setSelectedProcedure(updated);
        }}
        onDeleted={(deleted) => {
          const code = field(deleted, "codigo_procedimento", "id");
          setProcedures((current) => current.filter((item) => field(item, "codigo_procedimento", "id") !== code));
          setSelectedProcedure(null);
        }}
      />
    </section>
  );
}
