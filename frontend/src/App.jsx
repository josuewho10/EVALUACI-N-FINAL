import { useEffect, useState } from 'react';
import Login from './components/Login.jsx';
import Students from './components/Students.jsx';

export default function App() {
  const [session, setSession] = useState(() => {
    const token = localStorage.getItem('aula_token');
    try { return token ? { token, user: JSON.parse(localStorage.getItem('aula_user')) } : null; }
    catch { localStorage.removeItem('aula_token'); return null; }
  });
  useEffect(() => {
    const expireSession = () => setSession(null);
    window.addEventListener('aula:session-expired', expireSession);
    return () => window.removeEventListener('aula:session-expired', expireSession);
  }, []);
  function onAuthenticated(data) {
    localStorage.setItem('aula_token', data.token);
    localStorage.setItem('aula_user', JSON.stringify(data.user));
    setSession(data);
  }
  function logout() { localStorage.removeItem('aula_token'); localStorage.removeItem('aula_user'); setSession(null); }
  return session?.token ? <Students user={session.user} onLogout={logout} /> : <Login onAuthenticated={onAuthenticated} />;
}
