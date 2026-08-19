import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, User, Lock, Phone } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export const CustomerRegister = () => {
  const navigate = useNavigate();
  const { loginCustomer } = useAuthStore();
  
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call for registration
    if (fullName && phone && password) {
      loginCustomer({
        id: 'CUST-' + Math.floor(Math.random() * 1000),
        fullName: fullName,
        phone: phone
      });
      navigate('/profil');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-lg border border-slate-200 animate-slide-up">
        <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
          <UserPlus size={32} />
        </div>
        <h1 className="text-2xl font-bold text-center text-slate-800 mb-2">Ro'yxatdan o'tish</h1>
        <p className="text-center text-slate-500 mb-8">Yangi akkaunt yarating va xaridlarni boshlang</p>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">To'liq ismingiz</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User size={18} className="text-slate-400" />
              </div>
              <input 
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="F.I.SH."
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Telefon raqam</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Phone size={18} className="text-slate-400" />
              </div>
              <input 
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+998"
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Parol o'ylab toping</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock size={18} className="text-slate-400" />
              </div>
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Kamida 6 ta belgi"
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary transition-colors"
                minLength={6}
                required
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-primary-hover transition-colors shadow-md shadow-primary/20 mt-4">
            Akkaunt yaratish
          </button>
        </form>

        <p className="text-center text-slate-600 text-sm mt-8">
          Akkauntingiz bormi? <Link to="/login" className="text-primary font-bold hover:underline">Kirish</Link>
        </p>
      </div>
    </div>
  );
};
