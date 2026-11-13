import { ChevronDown, Download, Search } from "lucide-react";
import "./procedure-filters.css";

type ProcedureFiltersProps = {
  onSearchChange?: (value: string) => void;
  onTypeChange?: (value: string) => void;
  onStatusChange?: (value: string) => void;
  onExport?: () => void;
};

export function ProcedureFilters({
  onSearchChange,
  onTypeChange,
  onStatusChange,
  onExport,
}: ProcedureFiltersProps) {
  return (
    <section className="procedure-filters" aria-label="Filtros de procedimentos">
      <label className="procedure-filters__search">
        <Search aria-hidden="true" className="procedure-filters__search-icon" size={16} />
        <span className="sr-only">Pesquisar procedimentos por código ou título</span>
        <input
          type="search"
          placeholder="Pesquisar por código ou título"
          onChange={(event) => onSearchChange?.(event.target.value)}
        />
      </label>

      <label className="procedure-filters__select-wrap">
        <span className="sr-only">Filtrar por tipo</span>
        <select defaultValue="" onChange={(event) => onTypeChange?.(event.target.value)}>
          <option value="">Tipo procedimento: Todos</option>
          <option value="cp">Concurso Público</option>
          <option value="cr">Concurso Restrito</option>
          <option value="ad">Ajuste Direto</option>
        </select>
        <ChevronDown aria-hidden="true" className="procedure-filters__chevron" size={15} />
      </label>

      <label className="procedure-filters__select-wrap">
        <span className="sr-only">Filtrar por estado</span>
        <select defaultValue="" onChange={(event) => onStatusChange?.(event.target.value)}>
          <option value="">Estado: Todos os estados</option>
          <option value="inicial">Inicial</option>
          <option value="ato">Ato Público</option>
          <option value="analise">Análise de Propostas</option>
          <option value="adjudicacao">Adjudicação</option>
        </select>
        <ChevronDown aria-hidden="true" className="procedure-filters__chevron" size={15} />
      </label>

      {/* <button className="procedure-filters__export" type="button" onClick={onExport}>
        <Download aria-hidden="true" size={15} />
        <span>Exportar CSV</span>
      </button> */}
    </section>
  );
}
