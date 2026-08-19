import React from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Heart, Search, User, Menu, Bell } from 'lucide-react';

export const CustomerLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 text-slate-600">
              <Menu size={24} />
            </button>
            <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
              <span className="bg-primary text-white w-8 h-8 rounded-lg flex items-center justify-center">C</span>
              CreditStore
            </Link>
          </div>
          
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700">
            <NavLink to="/" className={({ isActive }) => `transition-colors ${isActive ? 'text-primary font-bold' : 'hover:text-primary'}`}>Bosh sahifa</NavLink>
            <NavLink to="/katalog" className={({ isActive }) => `transition-colors ${isActive ? 'text-primary font-bold' : 'hover:text-primary'}`}>Katalog</NavLink>
            <NavLink to="/kredit" className={({ isActive }) => `transition-colors ${isActive ? 'text-primary font-bold' : 'hover:text-primary'}`}>Kredit</NavLink>
            <NavLink to="/biz-haqimizda" className={({ isActive }) => `transition-colors ${isActive ? 'text-primary font-bold' : 'hover:text-primary'}`}>Biz haqimizda</NavLink>
            <NavLink to="/aloqa" className={({ isActive }) => `transition-colors ${isActive ? 'text-primary font-bold' : 'hover:text-primary'}`}>Aloqa</NavLink>
          </nav>
          
          <div className="flex items-center gap-3 lg:gap-5 text-slate-600">
            <button className="hidden sm:flex items-center justify-center p-2 hover:bg-slate-100 rounded-full transition-colors">
              <Search size={22} />
            </button>
            <Link to="/profil/sevimlilar" className="relative p-2 hover:bg-slate-100 rounded-full transition-colors">
              <Heart size={22} />
              <span className="absolute top-1 right-1 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span>
            </Link>
            <Link to="/savat" className="relative p-2 hover:bg-slate-100 rounded-full transition-colors">
              <ShoppingCart size={22} />
              <span className="absolute top-1 right-1 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
            </Link>
            <Link to="/profil" className="hidden sm:flex items-center justify-center p-2 hover:bg-slate-100 rounded-full transition-colors relative group">
              <User size={22} className="group-hover:text-primary transition-colors" />
            </Link>
          </div>
        </div>
      </header>
      
      <main className="flex-1">
        <Outlet />
      </main>
      
      <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
              <span className="bg-primary text-white w-6 h-6 rounded flex items-center justify-center text-xs">C</span>
              CreditStore
            </h3>
            <p className="text-sm text-slate-400 mb-4">Eng sifatli texnikalar va mebellarni muddatli to'lov evaziga xarid qiling.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Mijozlar uchun</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/kredit" className="hover:text-white transition-colors">Kredit shartlari</Link></li>
              <li><Link to="/yetkazib-berish" className="hover:text-white transition-colors">Yetkazib berish</Link></li>
              <li><Link to="/qaytarish" className="hover:text-white transition-colors">Qaytarish va almashtirish</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">Ko'p so'raladigan savollar</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Kompaniya</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/biz-haqimizda" className="hover:text-white transition-colors">Biz haqimizda</Link></li>
              <li><Link to="/dokonlar" className="hover:text-white transition-colors">Do'konlarimiz</Link></li>
              <li><Link to="/vakansiyalar" className="hover:text-white transition-colors">Vakansiyalar</Link></li>
              <li><Link to="/aloqa" className="hover:text-white transition-colors">Aloqa</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Aloqa</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-primary font-bold text-lg">+998 71 200 00 00</li>
              <li>info@creditstore.uz</li>
              <li className="mt-4 flex gap-4">
                {/* Social icons placeholders */}
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"></div>
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"></div>
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"></div>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};
