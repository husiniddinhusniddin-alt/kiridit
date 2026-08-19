import React from 'react';
import { Outlet, NavLink, Navigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  CreditCard, 
  Settings, 
  LogOut,
  Bell
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export const AdminLayout = () => {
  const { isAdminLoggedIn, logoutAdmin } = useAuthStore();

  if (!isAdminLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Buyurtmalar (Orders)', path: '/admin/orders', icon: ShoppingCart },
    { name: 'Mahsulotlar (Products)', path: '/admin/products', icon: Package },
    { name: 'Kreditlar (Credits)', path: '/admin/credits', icon: CreditCard },
    { name: 'Mijozlar (Customers)', path: '/admin/customers', icon: Users },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden animate-fade-in">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-white flex flex-col h-full flex-shrink-0 animate-slide-up shadow-2xl z-20">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-primary to-blue-500 rounded-xl flex items-center justify-center shadow-lg animate-scale-in delay-100 opacity-0">
            <LayoutDashboard size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 animate-slide-up delay-200 opacity-0">Kredit Store</h1>
            <p className="text-xs text-slate-400 font-medium tracking-wider animate-slide-up delay-300 opacity-0">ADMIN PANEL</p>
          </div>
        </div>
        
        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-primary text-white' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <item.icon size={20} />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>
        
        <div className="p-4 border-t border-slate-800">
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white w-full transition-colors">
            <Settings size={20} />
            <span className="font-medium">Sozlamalar</span>
          </button>
          <button onClick={logoutAdmin} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-slate-800 hover:text-red-300 w-full transition-colors mt-1">
            <LogOut size={20} />
            <span className="font-medium">Tizimdan chiqish</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-slate-50 relative">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 shadow-sm z-10 animate-fade-in delay-200 opacity-0 forwards">
          <h2 className="text-xl font-bold text-slate-800">Boshqaruv paneli</h2>
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-500 hover:text-primary transition-colors bg-slate-100 hover:bg-primary/10 rounded-full">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="w-10 h-10 bg-gradient-to-tr from-primary to-blue-500 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                A
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-bold text-slate-800">Admin</div>
                <div className="text-xs text-slate-500 font-medium">Boshqaruvchi</div>
              </div>
            </div>
          </div>
        </header>
        
        <main className="flex-1 overflow-y-auto p-8 animate-slide-up delay-300 opacity-0 forwards">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
