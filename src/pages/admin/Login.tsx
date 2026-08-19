import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { Lock } from 'lucide-react';

export const AdminLogin = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const { loginAdmin } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple hardcoded check for demo purposes
    if (password === 'admin123') {
      loginAdmin();
      navigate('/admin');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 animate-fade-in relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 w-full max-w-md shadow-2xl relative z-10 animate-slide-up border border-white/20">
        <div className="w-20 h-20 bg-gradient-to-tr from-primary to-blue-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg animate-scale-in delay-200">
          <Lock size={36} />
        </div>
        <h1 className="text-3xl font-bold text-center text-slate-800 mb-2 animate-slide-up delay-100 opacity-0">Admin Panel</h1>
        <p className="text-center text-slate-500 mb-8 animate-slide-up delay-200 opacity-0">Boshqaruv paneliga kirish uchun parolni kiriting</p>

        <form onSubmit={handleLogin} className="space-y-6 animate-slide-up delay-300 opacity-0">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Parol (demo: admin123)</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              placeholder="••••••••"
              className={`w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none transition-colors ${
                error ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-primary'
              }`}
            />
            {error && <p className="text-red-500 text-sm mt-2">Parol xato. Qaytadan urinib ko'ring.</p>}
          </div>
          <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-bold transition-colors">
            Kirish
          </button>
        </form>
      </div>
    </div>
  );
};
