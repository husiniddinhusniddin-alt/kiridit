import React, { useState } from 'react';
import { Search, Filter, Eye } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const Orders = () => {
  const [search, setSearch] = useState('');
  const { orders, updateOrderStatus } = useAppStore();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-200">
        <h2 className="text-xl font-bold text-slate-800">Buyurtmalar ro'yxati</h2>
        <p className="text-sm text-slate-500">Jami {orders.length} ta buyurtma</p>
      </div>

      {/* Filters */}
      <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buyurtma ID bo'yicha qidirish..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="flex gap-2">
          <select className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 outline-none">
            <option>Barcha statuslar</option>
            <option>Yangi</option>
            <option>Yetkazilmoqda</option>
            <option>Yetkazildi</option>
          </select>
          <button className="bg-white border border-slate-200 text-slate-600 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <th className="p-4">ID / Sana</th>
              <th className="p-4">Mijoz</th>
              <th className="p-4 text-right">Summa</th>
              <th className="p-4 text-center">To'lov usuli</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right">Batafsil</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map(order => (
              <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="p-4">
                  <div className="font-semibold text-slate-800 text-sm">{order.id}</div>
                  <div className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleString()}</div>
                </td>
                <td className="p-4">
                  <div className="font-medium text-slate-700 text-sm">Mijoz {order.customerId}</div>
                </td>
                <td className="p-4 text-right">
                  <div className="font-bold text-slate-800 text-sm">{order.totalAmount.toLocaleString()} so'm</div>
                </td>
                <td className="p-4 text-center">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    order.paymentType === 'Kredit' ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {order.paymentType}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <select 
                    className={`text-xs font-bold px-2 py-1.5 rounded-lg outline-none border border-transparent hover:border-slate-200 cursor-pointer ${
                      order.status === 'Yangi' ? 'bg-blue-100 text-blue-700' :
                      order.status === 'Yetkazildi' ? 'bg-emerald-100 text-emerald-700' :
                      'bg-orange-100 text-orange-700'
                    }`}
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                  >
                    <option value="Yangi">Yangi</option>
                    <option value="Tasdiqlandi">Tasdiqlandi</option>
                    <option value="Yetkazilmoqda">Yetkazilmoqda</option>
                    <option value="Yetkazildi">Yetkazildi</option>
                    <option value="Bekor qilindi">Bekor qilindi</option>
                  </select>
                </td>
                <td className="p-4 text-right">
                  <button className="p-2 bg-slate-50 text-slate-500 hover:text-primary hover:bg-primary/10 border border-slate-200 rounded-lg transition-colors">
                    <Eye size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
