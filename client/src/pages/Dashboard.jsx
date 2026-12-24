import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    api
      .get('/auth/me', { headers: { Authorization: `Bearer ${token}` } })
      .then(({ data }) => setUser(data.user))
      .catch((err) => {
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
        } else {
          setError('Unable to connect to the server');
        }
      });
  }, [navigate]);

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <aside className="bg-slate-900 p-6 text-white md:w-64">
        <h1 className="text-xl font-bold text-indigo-400">OpportunityHub</h1>
        <p className="mt-6 rounded-lg bg-slate-800 p-3">Dashboard</p>
        <button onClick={logout} className="mt-4 p-3 text-slate-300">Logout</button>
      </aside>
      <main className="flex-1 p-6">
        <div className="rounded-2xl bg-white p-6 shadow">
          <h2 className="text-2xl font-bold text-slate-800">
            {error || (user ? `Welcome, ${user.name}!` : 'Loading...')}
          </h2>
          <p className="mt-2 text-slate-500">{user?.email}</p>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;