import { useEffect, useRef, useState, type FormEvent } from "react";
import { ClipboardPlus, X } from "lucide-react";
import "./create-procedure-drawer.css";

type Procedure = Record<string, unknown>;
type Props = {
  open: boolean;
  onClose: () => void;
  onCreated: (procedure: Procedure) => void;
};

const initialForm = {
  codigo_procedimento: "",
  titulo: "",
  tipo_procedimento: "Concurso Público",
  entidade_adjudicante: "",
  data_publicacao: "",
};

export function CreateProcedureDrawer({ open, onClose, onCreated }: Props) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setForm(initialForm);
    setError("");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstField.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !saving) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, saving]);

  if (!open) return null;

  const update = (key: keyof typeof initialForm, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const apiUrl = import.meta.env.VITE_API_URL;
    if (!apiUrl) {
      setError("A variável VITE_API_URL não está configurada.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const response = await fetch(`${apiUrl}/concursos`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, estado_atual: "Inicial" }),
      });
      if (!response.ok) {
        const detail = await response.text();
        throw new Error(detail || `A API respondeu com o estado ${response.status}.`);
      }
      let created: Procedure = { ...form, estado_atual: "Inicial" };
      if (response.status !== 204) {
        const data: unknown = await response.json().catch(() => null);
        if (typeof data === "object" && data !== null) created = data as Procedure;
      }
      onCreated(created);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Não foi possível registar o concurso.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="create-procedure__scrim" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) onClose(); }}>
      <aside className="create-procedure" role="dialog" aria-modal="true" aria-labelledby="create-procedure-title">
        <header className="create-procedure__header">
          <div className="create-procedure__heading">
            <span className="create-procedure__icon"><ClipboardPlus size={19} aria-hidden="true" /></span>
            <div><span className="create-procedure__eyebrow">NOVO PROCEDIMENTO</span><h2 id="create-procedure-title">Adicionar concurso</h2><p>Preencha os dados para iniciar o registo.</p></div>
          </div>
          <button className="create-procedure__icon-button" type="button" onClick={onClose} aria-label="Fechar" disabled={saving}><X size={17} /></button>
        </header>
        <form className="create-procedure__form" onSubmit={submit}>
          <section className="create-procedure__section">
            <div className="create-procedure__fields create-procedure__fields--two">
              <label>CÓDIGO DO PROCEDIMENTO
                <input ref={firstField} required maxLength={40} placeholder="Ex.: CP-2026-014" value={form.codigo_procedimento} onChange={(e) => update("codigo_procedimento", e.target.value)} />
              </label>
              <label>TIPO DE PROCEDIMENTO
                <select required value={form.tipo_procedimento} onChange={(e) => update("tipo_procedimento", e.target.value)}>
                  <option>Concurso Público</option><option>Concurso Restrito</option><option>Ajuste Direto</option>
                </select>
              </label>
            </div>
            <label>DESIGNAÇÃO DO CONCURSO
              <input required maxLength={200} placeholder="Ex.: Fornecimento de material de escritório" value={form.titulo} onChange={(e) => update("titulo", e.target.value)} />
            </label>
          </section>
          <section className="create-procedure__section">
            <label>ENTIDADE ADJUDICANTE
              <input required maxLength={160} placeholder="Nome da entidade" value={form.entidade_adjudicante} onChange={(e) => update("entidade_adjudicante", e.target.value)} />
            </label>
            <label>DATA DE PUBLICAÇÃO
              <input type="date" value={form.data_publicacao} onChange={(e) => update("data_publicacao", e.target.value)} />
            </label>
          </section>
          {error && <p className="create-procedure__error" role="alert">{error}</p>}
          <footer className="create-procedure__footer">
            <button type="button" className="create-procedure__cancel" onClick={onClose} disabled={saving}>Cancelar</button>
            <button type="submit" className="create-procedure__submit" disabled={saving}>{saving ? "A registar…" : "Registar concurso"}</button>
          </footer>
        </form>
      </aside>
    </div>
  );
}
