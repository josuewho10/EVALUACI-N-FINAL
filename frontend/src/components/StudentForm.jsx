import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = { code: '', firstName: '', lastName: '', email: '', program: '' };
export default function StudentForm({ student, onClose, onSubmit, busy }) {
  const [form, setForm] = useState(student || empty);
  useEffect(() => setForm(student || empty), [student]);
  function change(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  function submit(event) { event.preventDefault(); onSubmit({ ...form, code: form.code.trim().toUpperCase(), email: form.email.trim().toLowerCase() }); }
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="student-form-title">
      <div className="modal-heading"><div><span className="eyebrow">REGISTRO ACADÉMICO</span><h2 id="student-form-title">{student ? 'Editar estudiante' : 'Nuevo estudiante'}</h2></div><button className="icon-button" onClick={onClose} aria-label="Cerrar"><X size={20} /></button></div>
      <form className="student-form" onSubmit={submit}>
        <label>Código<input name="code" value={form.code} onChange={change} placeholder="20260001" maxLength="16" required /></label>
        <div className="form-row"><label>Nombres<input name="firstName" value={form.firstName} onChange={change} placeholder="Ana María" maxLength="100" required /></label><label>Apellidos<input name="lastName" value={form.lastName} onChange={change} placeholder="García López" maxLength="100" required /></label></div>
        <label>Correo institucional<input name="email" type="email" value={form.email} onChange={change} placeholder="ana@universidad.edu" maxLength="150" required /></label>
        <label>Programa académico <span className="optional">OPCIONAL</span><input name="program" value={form.program || ''} onChange={change} placeholder="Ingeniería de Sistemas" maxLength="80" /></label>
        <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancelar</button><button className="primary-button" disabled={busy}>{busy ? 'Guardando…' : student ? 'Guardar cambios' : 'Registrar estudiante'}</button></div>
      </form>
    </section>
  </div>;
}
