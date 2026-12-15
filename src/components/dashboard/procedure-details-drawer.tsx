import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, FileText, Paperclip, Pencil, Plus, RefreshCw, Save, X } from "lucide-react";
import deleteIcon from "../icons/delete.png";
import "./create-procedure-drawer.css";

type Procedure = Record<string, unknown>;
type Props = { procedure: Procedure | null; onClose: () => void; onUpdated: (procedure: Procedure) => void; onDeleted: (procedure: Procedure) => void };

const labels: Record<string, string> = {
  codigo_procedimento: "Código do procedimento",
  titulo: "Título do concurso",
  tipo_procedimento: "Tipo de procedimento",
  estado_atual: "Estado atual",
  entidade_adjudicante: "Entidade adjudicante",
  data_publicacao: "Data de publicação",
  data_criacao: "Data de registo",
  descricao: "Descrição",
  objeto: "Objeto do procedimento",
  valor_base: "Valor base",
  preco_base: "Preço base",
  prazo_execucao: "Prazo de execução",
};
const primaryFields = ["id_concurso", "codigo_procedimento", "titulo", "tipo_procedimento", "data_publicacao", "estado_atual"];

function displayValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value, null, 2);
  return String(value);
}

function displayLabel(key: string) {
  return labels[key] ?? key.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

type DocumentLink = { name: string; href: string };
const urlKeys = ["url", "href", "link", "uri", "download_url", "url_download", "caminho", "path"];
const nameKeys = ["nome", "nome_ficheiro", "filename", "file_name", "name", "titulo", "title", "descricao"];

function documentLinks(record: Procedure): DocumentLink[] {
  const links: DocumentLink[] = [];
  const add = (value: unknown) => {
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed) links.push({ name: trimmed.split(/[\\/]/).pop() || trimmed, href: trimmed });
      return;
    }
    if (Array.isArray(value)) { value.forEach(add); return; }
    if (typeof value !== "object" || value === null) return;
    const item = value as Record<string, unknown>;
    const href = urlKeys.map((key) => item[key]).find((candidate) => typeof candidate === "string" && candidate.trim());
    const name = nameKeys.map((key) => item[key]).find((candidate) => typeof candidate === "string" && candidate.trim());
    if (typeof href === "string") {
      links.push({ name: typeof name === "string" ? name : href.split(/[\\/?#]/).pop() || href, href });
      return;
    }
    Object.values(item).forEach(add);
  };

  Object.entries(record).forEach(([key, value]) => {
    if (/anex|document|ficheiro|arquivo|file/i.test(key)) add(value);
  });
  return links.filter((link, index) => links.findIndex((candidate) =>
    candidate.href === link.href || candidate.name.trim().toLocaleLowerCase() === link.name.trim().toLocaleLowerCase(),
  ) === index);
}

function isDocumentField(key: string) {
  return /anex|document|ficheiro|arquivo|file/i.test(key);
}

export function ProcedureDetailsDrawer({ procedure, onClose, onUpdated, onDeleted }: Props) {
  const [details, setDetails] = useState<Procedure | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [editValues, setEditValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [addingDocument, setAddingDocument] = useState(false);
  const [documentName, setDocumentName] = useState("");
  const [documentPath, setDocumentPath] = useState("");

  useEffect(() => {
    if (!procedure) return;
    setDetails(procedure);
    setError("");
    setEditing(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);

    const apiUrl = import.meta.env.VITE_API_URL;
    const code = procedure.codigo_procedimento;
    const controller = new AbortController();
    if (apiUrl && (typeof code === "string" || typeof code === "number")) {
      setLoading(true);
      fetch(`${apiUrl}/concursos/${encodeURIComponent(String(code))}`, { signal: controller.signal })
        .then(async (response) => {
          if (!response.ok) throw new Error(`A API respondeu com o estado ${response.status}.`);
          const data: unknown = await response.json();
          if (typeof data === "object" && data !== null && !Array.isArray(data)) setDetails(data as Procedure);
        })
        .catch((requestError: unknown) => {
          if (!controller.signal.aborted) setError(requestError instanceof Error ? requestError.message : "Não foi possível atualizar os dados da ficha.");
        })
        .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    }

    return () => {
      controller.abort();
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [procedure]);

  if (!procedure) return null;
  const record = details ?? procedure;
  const title = displayValue(record.titulo);
  const documents = documentLinks(record);
  const visibleFields = [...new Set([...primaryFields, ...Object.keys(record)])]
    .filter((key) => key !== "id" && key !== "entidade_adjudicante" && !isDocumentField(key) && (primaryFields.includes(key) || Object.hasOwn(record, key)));

  function beginEdit() {
    const editable = Object.fromEntries(Object.entries(record)
      .filter(([, value]) => value === null || ["string", "number", "boolean"].includes(typeof value))
      .map(([key, value]) => [key, value == null ? "" : String(value)]));
    setEditValues(editable);
    setError("");
    setEditing(true);
  }

  async function saveChanges() {
    const apiUrl = import.meta.env.VITE_API_URL;
    const identifier = record.codigo_procedimento ?? record.id;
    if (!apiUrl || identifier === undefined || identifier === null) {
      setError("Não foi possível identificar o concurso para guardar as alterações.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const updated: Procedure = { ...record, ...editValues };
      const response = await fetch(`${apiUrl}/concursos/${encodeURIComponent(String(identifier))}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(updated),
      });
      if (!response.ok) throw new Error((await response.text()) || `A API respondeu com o estado ${response.status}.`);
      const data: unknown = response.status === 204 ? null : await response.json().catch(() => null);
      const saved = typeof data === "object" && data !== null && !Array.isArray(data) ? data as Procedure : updated;
      setDetails(saved);
      setEditing(false);
      onUpdated(saved);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Não foi possível guardar as alterações.");
    } finally {
      setSaving(false);
    }
  }

  async function refreshDetails() {
    const apiUrl = import.meta.env.VITE_API_URL;
    const identifier = procedure?.codigo_procedimento;
    if (!apiUrl || identifier === undefined || identifier === null) {
      setError("Não foi possível identificar o concurso para atualizar os documentos.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${apiUrl}/concursos/${encodeURIComponent(String(identifier))}`, {
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error((await response.text()) || `A API respondeu com o estado ${response.status}.`);
      const data: unknown = await response.json();
      if (typeof data !== "object" || data === null || Array.isArray(data)) throw new Error("A resposta da API não contém os dados do concurso.");
      setDetails(data as Procedure);
      onUpdated(data as Procedure);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Não foi possível atualizar os documentos.");
    } finally {
      setLoading(false);
    }
  }

  async function addDocumentReference(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const apiUrl = import.meta.env.VITE_API_URL;
    const procedureId = record.id_concurso;
    if (!apiUrl || procedureId === undefined || procedureId === null) {
      setError("Não foi possível identificar o concurso para associar o anexo.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const stateResponse = await fetch(`${apiUrl}/estado_concursos/${encodeURIComponent(String(procedureId))}`, {
        headers: { Accept: "application/json" },
      });
      if (!stateResponse.ok) throw new Error((await stateResponse.text()) || `A API respondeu com o estado ${stateResponse.status}.`);
      const stateData: unknown = await stateResponse.json();
      if (typeof stateData !== "object" || stateData === null || Array.isArray(stateData)) throw new Error("A API não devolveu o estado atual do concurso.");
      const state = stateData as Record<string, unknown>;
      const stateId = state.id_estado ?? state.id;
      if (stateId === undefined || stateId === null) throw new Error("Não foi possível identificar o estado atual do concurso.");

      const response = await fetch(`${apiUrl}/estado_concursos/${encodeURIComponent(String(stateId))}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ anexos: [{ nome_anexo: documentName.trim(), caminho_anexo: documentPath.trim() }] }),
      });
      if (!response.ok) throw new Error((await response.text()) || `A API respondeu com o estado ${response.status}.`);
      setDocumentName("");
      setDocumentPath("");
      setAddingDocument(false);
      await refreshDetails();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Não foi possível associar o anexo.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteProcedure() {
    const identifier = record.codigo_procedimento ?? record.id;
    const apiUrl = import.meta.env.VITE_API_URL;
    if (!apiUrl || identifier === undefined || identifier === null) {
      setError("Não foi possível identificar o concurso para eliminar.");
      return;
    }
    if (!window.confirm(`Confirma a eliminação do concurso “${title}”? Esta ação não pode ser desfeita.`)) return;
    setSaving(true);
    setError("");
    try {
      const response = await fetch(`${apiUrl}/concursos/${encodeURIComponent(String(identifier))}`, { method: "DELETE" });
      if (!response.ok) throw new Error((await response.text()) || `A API respondeu com o estado ${response.status}.`);
      onDeleted(record);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Não foi possível eliminar o concurso.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="create-procedure__scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className="create-procedure procedure-details" role="dialog" aria-modal="true" aria-labelledby="procedure-details-title">
        <header className="create-procedure__header">
          <div className="procedure-details__heading"><span className="create-procedure__eyebrow">INFORMAÇÕES GERAIS</span></div>
        </header>
        <div className="procedure-details__body">
          {loading && <p className="procedure-details__notice" role="status">A carregar informação completa…</p>}
          {error && <p className="procedure-details__notice" role="alert">{error}</p>}
          <section className="procedure-details__section" aria-label="Informações do concurso">
            <h3>Dados do procedimento</h3>
            <dl className="procedure-details__grid">
              {visibleFields.map((key) => {
                const value = record[key];
                return (
                <div className="procedure-details__item" key={key}>
                  <dt>{displayLabel(key)}</dt><dd>{editing && Object.hasOwn(editValues, key) ? <input className="procedure-details__edit-input" aria-label={displayLabel(key)} value={editValues[key]} onChange={(event) => setEditValues((current) => ({ ...current, [key]: event.target.value }))} /> : displayValue(value)}</dd>
                </div>
                );
              })}
            </dl>
          </section>
          <section className="procedure-details__documents" aria-labelledby="procedure-documents-title">
            <div className="procedure-details__documents-heading">
              <h3 id="procedure-documents-title">Documentos do Concurso</h3>
              <div className="procedure-details__document-actions">
                <button className="procedure-details__document-action" type="button" onClick={() => setAddingDocument((current) => !current)} disabled={saving}><Plus size={15} />Associar anexo</button>
                <button className="procedure-details__refresh-button" type="button" onClick={() => void refreshDetails()} disabled={loading || saving} aria-label="Atualizar documentos" title="Atualizar documentos"><RefreshCw size={15} className={loading ? "is-spinning" : undefined} /></button>
              </div>
            </div>
            {addingDocument && <form className="procedure-details__document-form" onSubmit={(event) => void addDocumentReference(event)}>
              <p>Associe uma referência interna. O ficheiro não é carregado para a aplicação.</p>
              <label>Nome do anexo<input required maxLength={100} value={documentName} onChange={(event) => setDocumentName(event.target.value)} placeholder="Ex.: Anúncio do concurso" /></label>
              <label>Caminho interno<input required maxLength={255} value={documentPath} onChange={(event) => setDocumentPath(event.target.value)} placeholder="Caminho interno do documento" /></label>
              <div><button className="create-procedure__cancel" type="button" onClick={() => setAddingDocument(false)} disabled={saving}>Cancelar</button><button className="procedure-details__edit-button procedure-details__edit-button--primary" type="submit" disabled={saving}><Paperclip size={14} />{saving ? "A associar…" : "Associar anexo"}</button></div>
            </form>}
            {documents.length > 0 ? (
              <ul>
                {documents.map((document, index) => (
                  <li key={`${document.href}-${index}`}>
                    <FileText size={18} aria-hidden="true" />
                    <a href={document.href} target="_blank" rel="noreferrer">{document.name}</a>
                    <a className="procedure-details__open-document" href={document.href} target="_blank" rel="noreferrer" aria-label={`Abrir ${document.name}`}><ArrowUpRight size={16} aria-hidden="true" /></a>
                  </li>
                ))}
              </ul>
            ) : <p>Não existem documentos associados a este concurso.</p>}
          </section>
        </div>
        <footer className="procedure-details__footer">
          <div className="procedure-details__header-actions">
            {editing ? <>
              <button className="procedure-details__edit-button" type="button" onClick={() => { setEditing(false); setError(""); }} disabled={saving}>Cancelar</button>
              <button className="procedure-details__edit-button procedure-details__edit-button--primary" type="button" onClick={() => void saveChanges()} disabled={saving}><Save size={14} />{saving ? "A guardar…" : "Guardar"}</button>
            </> : <>
              <button className="procedure-details__edit-button procedure-details__edit-button--primary" type="button" onClick={beginEdit} disabled={saving}><Pencil size={14} />Editar</button>
              <button className="procedure-details__edit-button procedure-details__edit-button--danger" type="button" onClick={() => void deleteProcedure()} disabled={saving}><img src={deleteIcon} alt="" />Eliminar</button>
            </>}
          </div>
          <button className="create-procedure__cancel" type="button" onClick={onClose}>Fechar ficha</button>
        </footer>
      </aside>
    </div>
  );
}
