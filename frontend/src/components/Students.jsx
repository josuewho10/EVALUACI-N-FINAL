import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, GraduationCap, LogOut, Pencil, Plus, Search, Trash2, Users } from 'lucide-react';
import { getApiError, studentsApi } from '../api/client.js';
import StudentForm from './StudentForm.jsx';

export default function Students({ user, onLogout }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState(null);
  const showNotice = useCallback((message, type = 'success') => { setNotice({ message, type }); window.setTimeout(() => setNotice(null), 3600); }, []);
  const load = useCallback(async () => {
    setLoading(true);
    try { setStudents(await studentsApi.list()); }
    catch (error) { showNotice(getApiError(error), 'error'); }
    finally { setLoading(false); }
  }, [showNotice]);
  useEffect(() => { load(); }, [load]);
  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('es');
    return students.filter((s) => [s.code, s.firstName, s.lastName, s.email, s.program].join(' ').toLocaleLowerCase('es').includes(term));
  }, [students, query]);
  function openCreate() { setEditing(null); setFormOpen(true); }
  function openEdit(student) { setEditing(student); setFormOpen(true); }
  async function save(data) {
    setBusy(true);
    try { if (editing) await studentsApi.update(editing.id, data); else await studentsApi.create(data); setFormOpen(false); showNotice(editing ? 'Cambios guardados.' : 'Estudiante registrado.'); await load(); }
    catch (error) { showNotice(getApiError(error), 'error'); }
    finally { setBusy(false); }
  }
  async function remove(student) {
    if (!window.confirm(`¿Eliminar a ${student.firstName} ${student.lastName}? Esta acción no se puede deshacer.`)) return;
    try { await studentsApi.remove(student.id); showNotice('Estudiante eliminado.'); await load(); }
    catch (error) { showNotice(getApiError(error), 'error'); }
  }
  const initials = (user?.name || 'A').split(' ').slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  return <div className="app-shell">
    <aside className="sidebar"><a className="brand" href="#top"><span className="brand-mark"><GraduationCap size={24} /></span><span>Aula<span className="brand-dot">.</span><small>ADMINISTRACIÓN</small></span></a><div className="side-label">ESPACIO DE TRABAJO</div><div className="side-link active"><Users size={18} /> Estudiantes <span className="nav-count">{students.length}</span></div><div className="sidebar-bottom"><div className="secure-note"><span className="secure-pulse" /> Sesión protegida</div><button className="profile" onClick={onLogout} title="Cerrar sesión"><span className="avatar">{initials}</span><span className="profile-name">{user?.name || 'Administrador'}<small>{user?.email}</small></span><LogOut size={17} /></button></div></aside>
    <main className="workspace" id="top"><header className="topbar"><div className="breadcrumb">Panel <span>/</span> <strong>Estudiantes</strong></div><div className="top-user"><span className="online-dot" /> Cuenta activa</div></header>
      <section className="content"><div className="page-intro"><div><div className="eyebrow"><BookOpen size={14} /> GESTIÓN ACADÉMICA</div><h1>Estudiantes</h1><p>Administra los registros de tu comunidad académica.</p></div><button className="primary-button add-button" onClick={openCreate}><Plus size={18} /> Nuevo estudiante</button></div>
        <div className="summary-grid"><article className="summary-card"><div className="summary-icon lavender"><Users size={20} /></div><div><span className="summary-label">Estudiantes registrados</span><strong>{students.length.toString().padStart(2, '0')}</strong></div><span className="summary-caption">en total</span></article><article className="summary-card"><div className="summary-icon mint"><GraduationCap size={20} /></div><div><span className="summary-label">Programas académicos</span><strong>{new Set(students.map((s) => s.program).filter(Boolean)).size.toString().padStart(2, '0')}</strong></div><span className="summary-caption">representados</span></article></div>
        <section className="table-card"><div className="table-heading"><div><h2>Directorio de estudiantes</h2><p>Información y datos de contacto</p></div><label className="search-box"><Search size={17} /><input aria-label="Buscar estudiantes" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar estudiante..." /></label></div>
          <div className="table-scroll"><table><thead><tr><th>ESTUDIANTE</th><th>CÓDIGO</th><th>PROGRAMA</th><th>CONTACTO</th><th className="actions-col">ACCIONES</th></tr></thead><tbody>
            {loading ? <tr><td colSpan="5" className="empty-state">Cargando directorio…</td></tr> : filtered.length === 0 ? <tr><td colSpan="5" className="empty-state">{query ? 'No encontramos coincidencias.' : 'Aún no hay estudiantes. Registra el primero para comenzar.'}</td></tr> : filtered.map((student, index) => <tr key={student.id}><td><div className="student-cell"><span className={`student-avatar avatar-${index % 5}`}>{`${student.firstName[0]}${student.lastName[0]}`.toUpperCase()}</span><span><strong>{student.firstName} {student.lastName}</strong><small>Estudiante</small></span></div></td><td><span className="code-pill">{student.code}</span></td><td>{student.program ? <span className="program-pill">{student.program}</span> : <span className="muted">Sin asignar</span>}</td><td><a className="email-link" href={`mailto:${student.email}`}>{student.email}</a></td><td><div className="row-actions"><button className="icon-button" onClick={() => openEdit(student)} aria-label={`Editar ${student.firstName}`}><Pencil size={16} /></button><button className="icon-button danger-hover" onClick={() => remove(student)} aria-label={`Eliminar ${student.firstName}`}><Trash2 size={16} /></button></div></td></tr>)}
          </tbody></table></div><div className="table-footer"><span>Mostrando <strong>{filtered.length}</strong> de <strong>{students.length}</strong> estudiantes</span><span className="footer-mark">AULA <span>·</span> DIRECTORIO</span></div>
        </section>
        <footer className="page-footer">Un espacio organizado para aprender mejor.<span>© 2026 Aula</span></footer>
      </section>
    </main>
    {formOpen && <StudentForm student={editing} onClose={() => setFormOpen(false)} onSubmit={save} busy={busy} />}
    {notice && <div className={`toast ${notice.type}`} role="status">{notice.message}</div>}
  </div>;
}
