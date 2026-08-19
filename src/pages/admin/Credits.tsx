import React, { useState } from 'react';
import { Search, Filter, Eye, CheckCircle, XCircle } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const Credits = () => {
  const [search, setSearch] = useState('');
  const { credits, updateCreditStatus } = useAppStore();

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-200">
        <h2 className="text-xl font-bold text-slate-800">Kredit arizalari</h2>
        <p className="text-sm text-slate-500">Mijozlarning muddatli to'lov uchun qoldirgan arizalari</p>
      </div>

      {/* Filters */}
      <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Mijoz ismi yoki ariza ID si..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="flex gap-2">
          <select className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 outline-none">
            <option>Barcha statuslar</option>
            <option>Kutilmoqda</option>
            <option>Tasdiqlandi</option>
            <option>Rad etildi</option>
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
              <th className="p-4">Ariza ID</th>
              <th className="p-4">Mijoz</th>
              <th className="p-4">Mahsulot</th>
              <th className="p-4 text-right">Kredit summasi</th>
              <th className="p-4 text-center">Muddat</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {credits.map(app => (
              <tr key={app.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="p-4">
                  <div className="font-semibold text-slate-800 text-sm">{app.id}</div>
                  <div className="text-xs text-slate-500">{new Date(app.date).toLocaleDateString()}</div>
                </td>
                <td className="p-4">
                  <div className="font-semibold text-slate-800 text-sm">{app.customer}</div>
                  <div className="text-xs text-slate-500">{app.phone}</div>
                </td>
                <td className="p-4 text-sm text-slate-600 font-medium">
                  {app.product}
                </td>
                <td className="p-4 text-right">
                  <div className="font-bold text-slate-800 text-sm">{app.amount.toLocaleString()} so'm</div>
                  <div className="text-xs text-slate-500">Bosh. to'lov: {app.initial.toLocaleString()} so'm</div>
                </td>
                <td className="p-4 text-center">
                  <span className="font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded">
                    {app.months} oy
                  </span>
                </td>
                <td className="p-4 text-center">
                  <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                    app.status === 'Kutilmoqda' ? 'bg-orange-100 text-orange-600' :
                    app.status === 'Tasdiqlandi' ? 'bg-emerald-100 text-emerald-600' :
                    'bg-red-100 text-red-600'
                  }`}>
                    {app.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {app.status === 'Kutilmoqda' && (
                      <>
                        <button onClick={() => updateCreditStatus(app.id, 'Tasdiqlandi')} title="Tasdiqlash" className="p-1.5 text-emerald-500 hover:bg-emerald-50 rounded-lg transition-colors border border-emerald-200">
                          <CheckCircle size={16} />
                        </button>
                        <button onClick={() => updateCreditStatus(app.id, 'Rad etildi')} title="Rad etish" className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-red-200">
                          <XCircle size={16} />
                        </button>
                      </>
                    )}
                    <button title="Batafsil" className="p-1.5 text-slate-500 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors border border-slate-200">
                      <Eye size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
