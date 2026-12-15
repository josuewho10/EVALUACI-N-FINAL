import { useState } from 'react';
import { ArrowRight, GraduationCap, LockKeyhole } from 'lucide-react';
import { authApi, getApiError } from '../api/client.js';

export default function Login({ onAuthenticated }) {
  const [registering, setRegistering] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  function change(event) { setForm({ ...form, [event.target.name]: event.target.value }); setError(''); }
  async function submit(event) {
    event.preventDefault(); setBusy(true); setError('');
    try { onAuthenticated(await authApi[registering ? 'register' : 'login'](form)); }
    catch (e) { setError(getApiError(e)); }
    finally { setBusy(false); }
  }
  return <main className="login-page">
    <section className="login-card">
      <div className="brand-mark"><GraduationCap size={27} /></div>
      <span className="eyebrow">AULA · ADMINISTRACIÓN</span>
      <h1>{registering ? 'Crea tu cuenta' : 'Bienvenido de nuevo'}</h1>
      <p className="muted">{registering ? 'Regístrate para empezar a gestionar estudiantes.' : 'Ingresa para administrar tus estudiantes.'}</p>
      <form className="auth-form" onSubmit={submit}>
        {registering && <label>Nombre completo<input name="name" value={form.name} onChange={change} placeholder="Tu nombre" autoComplete="name" required maxLength="120" /></label>}
        <label>Correo electrónico<input name="email" type="email" value={form.email} onChange={change} placeholder="nombre@universidad.edu" autoComplete="email" required /></label>
        <label>Contraseña<span className="password-wrap"><input name="password" type="password" value={form.password} onChange={change} placeholder="Mínimo 8 caracteres" autoComplete={registering ? 'new-password' : 'current-password'} minLength="8" required /><LockKeyhole size={16} /></span></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="primary-button full-button" disabled={busy}>{busy ? 'Un momento…' : registering ? 'Crear cuenta' : 'Iniciar sesión'} <ArrowRight size={17} /></button>
      </form>
      <p className="switch-auth">{registering ? '¿Ya tienes cuenta?' : '¿Primera vez aquí?'} <button type="button" onClick={() => { setRegistering(!registering); setError(''); }}> {registering ? 'Inicia sesión' : 'Crea una cuenta'}</button></p>
    </section>
    <p className="login-footnote">Gestión académica sencilla y segura</p>
  </main>;
}
