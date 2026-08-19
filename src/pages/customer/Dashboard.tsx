import React, { useState } from 'react';
import { NavLink, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { User, ShoppingBag, CreditCard, Clock, Heart, Bell, Settings, LogOut } from 'lucide-react';
import { orders } from '../../api/mockData';
import { useAuthStore } from '../../store/useAuthStore';

const Sidebar = () => {
  const navigate = useNavigate();
  const { customerData, logoutCustomer } = useAuthStore();
  
  const handleLogout = () => {
    logoutCustomer();
    navigate('/');
  };

  const menuItems = [
    { name: 'Profil', path: '/profil', icon: User, end: true },
    { name: 'Zakazlarim', path: '/profil/zakazlar', icon: ShoppingBag, end: false },
    { name: 'Kreditlarim', path: '/profil/kreditlar', icon: CreditCard, end: false },
    { name: 'To\'lovlar tarixi', path: '/profil/tolovlar', icon: Clock, end: false },
    { name: 'Sevimlilar', path: '/profil/sevimlilar', icon: Heart, end: false },
    { name: 'Bildirishnomalar', path: '/profil/xabarlar', icon: Bell, end: false },
    { name: 'Sozlamalar', path: '/profil/sozlamalar', icon: Settings, end: false },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden sticky top-24 animate-slide-up shadow-sm">
      <div className="p-6 border-b border-slate-100 flex items-center gap-4">
        <div className="w-14 h-14 bg-gradient-to-tr from-primary to-blue-500 text-white text-xl font-bold rounded-full flex items-center justify-center shadow-md">
          {customerData?.fullName?.charAt(0) || 'M'}
        </div>
        <div>
          <h2 className="font-bold text-slate-800">{customerData?.fullName || 'Mijoz'}</h2>
          <p className="text-sm text-slate-500">{customerData?.phone || '+998 90 000 00 00'}</p>
        </div>
      </div>
      <nav className="p-3 space-y-1">
        {menuItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${
                isActive ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <item.icon size={20} />
            {item.name}
          </NavLink>
        ))}
        <div className="pt-2 mt-2 border-t border-slate-100">
          <button onClick={handleLogout} className="flex w-full items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-red-500 hover:bg-red-50">
            <LogOut size={20} />
            Tizimdan chiqish
          </button>
        </div>
      </nav>
    </div>
  );
};

const ProfileInfo = () => {
  const { customerData } = useAuthStore();
  
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 animate-fade-in">
      <h2 className="text-xl font-bold text-slate-800 mb-6 pb-4 border-b border-slate-100">Shaxsiy ma'lumotlar</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-500 mb-1">F.I.Sh.</label>
          <div className="font-medium text-slate-900">{customerData?.fullName || 'Kiritilmagan'}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-500 mb-1">Telefon raqam</label>
          <div className="font-medium text-slate-900">{customerData?.phone || 'Kiritilmagan'}</div>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-slate-500 mb-1">Manzil</label>
          <div className="font-medium text-slate-900">Manzil qo'shilmagan</div>
        </div>
      </div>
      <div className="mt-8 pt-6 border-t border-slate-100">
        <button className="bg-primary/10 text-primary font-semibold px-6 py-2.5 rounded-xl hover:bg-primary/20 transition-colors">
          Ma'lumotlarni tahrirlash
        </button>
      </div>
    </div>
  );
};

const Orders = () => {
  const customerOrders = orders.filter(o => o.customerId === '1');
  
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 animate-fade-in">
      <h2 className="text-xl font-bold text-slate-800 mb-6 pb-4 border-b border-slate-100">Mening zakazlarim</h2>
      <div className="space-y-4">
        {customerOrders.length > 0 ? customerOrders.map(order => (
          <div key={order.id} className="border border-slate-200 rounded-xl p-4 sm:p-5 hover:border-primary/30 transition-colors">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <div className="text-sm text-slate-500 mb-1">Buyurtma raqami:</div>
                <div className="font-bold text-slate-800">{order.id}</div>
              </div>
              <div>
                <div className="text-sm text-slate-500 mb-1">Sana:</div>
                <div className="font-medium text-slate-800">{new Date(order.createdAt).toLocaleDateString()}</div>
              </div>
              <div>
                <div className="text-sm text-slate-500 mb-1">Summa:</div>
                <div className="font-bold text-primary">{order.totalAmount.toLocaleString()} so'm</div>
              </div>
              <div>
                <span className={`inline-block px-3 py-1 rounded-lg text-sm font-semibold ${
                  order.status === 'Yangi' ? 'bg-blue-100 text-blue-600' : 
                  order.status === 'Yetkazildi' ? 'bg-emerald-100 text-emerald-600' : 
                  'bg-orange-100 text-orange-600'
                }`}>
                  {order.status}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm font-medium text-primary hover:underline cursor-pointer">
              Batafsil ko'rish
            </div>
          </div>
        )) : (
          <div className="text-center py-8 text-slate-500">Sizda hozircha buyurtmalar yo'q</div>
        )}
      </div>
    </div>
  );
};

const Credits = () => (
  <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 animate-fade-in">
    <h2 className="text-xl font-bold text-slate-800 mb-6 pb-4 border-b border-slate-100">Faol kreditlarim</h2>
    
    <div className="border border-primary/20 bg-primary/5 rounded-2xl p-6 mb-6">
      <div className="flex flex-wrap items-start justify-between gap-6 mb-8">
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-1">iPhone 15 Pro Max</h3>
          <p className="text-sm text-slate-500">Shartnoma: #CRD-00124</p>
        </div>
        <span className="bg-emerald-100 text-emerald-600 text-sm font-bold px-3 py-1 rounded-lg">Faol</span>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div>
          <div className="text-sm text-slate-500 mb-1">Jami summa</div>
          <div className="font-bold text-slate-800">15 000 000 so'm</div>
        </div>
        <div>
          <div className="text-sm text-slate-500 mb-1">To'langan</div>
          <div className="font-bold text-emerald-600">3 000 000 so'm</div>
        </div>
        <div>
          <div className="text-sm text-slate-500 mb-1">Qolgan qarz</div>
          <div className="font-bold text-red-500">12 000 000 so'm</div>
        </div>
        <div>
          <div className="text-sm text-slate-500 mb-1">Oylik to'lov</div>
          <div className="font-bold text-slate-800">1 500 000 so'm</div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 border border-primary/10">
        <div>
          <div className="text-sm text-slate-500 mb-1">Keyingi to'lov sanasi:</div>
          <div className="font-bold text-orange-500">15-Oktabr, 2026</div>
        </div>
        <button className="bg-primary hover:bg-primary-hover text-white font-bold px-6 py-2.5 rounded-xl transition-colors">
          To'lov qilish
        </button>
      </div>
    </div>
  </div>
);

export const Dashboard = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-bold text-slate-800 mb-8 animate-fade-in">Shaxsiy kabinet</h1>
        
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-72 flex-shrink-0">
            <Sidebar />
          </div>
          
          <div className="flex-1">
            <Routes>
              <Route index element={<ProfileInfo />} />
              <Route path="zakazlar" element={<Orders />} />
              <Route path="kreditlar" element={<Credits />} />
              <Route path="tolovlar" element={<div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500">To'lovlar tarixi tez orada qo'shiladi...</div>} />
              <Route path="sevimlilar" element={<div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500">Sevimlilar bo'limi...</div>} />
              <Route path="*" element={<Navigate to="" replace />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
};
