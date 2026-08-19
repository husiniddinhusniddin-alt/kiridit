import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Filter } from 'lucide-react';
import { products } from '../../api/mockData';

export const Products = () => {
  const [search, setSearch] = useState('');

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Mahsulotlar</h2>
          <p className="text-sm text-slate-500">Jami {products.length} ta mahsulot</p>
        </div>
        <button className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 w-fit">
          <Plus size={18} /> Yangi qo'shish
        </button>
      </div>

      {/* Filters */}
      <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Mahsulot nomi yoki ID bo'yicha qidirish..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="flex gap-2">
          <select className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 outline-none w-full sm:w-auto">
            <option>Barcha kategoriyalar</option>
            <option>Telefonlar</option>
            <option>Noutbuklar</option>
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
              <th className="p-4">Rasm/Nomi</th>
              <th className="p-4">Kategoriya</th>
              <th className="p-4">Narxi</th>
              <th className="p-4">Omborda</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg border border-slate-200 bg-white p-1 overflow-hidden flex-shrink-0">
                      <img src={product.images[0]} alt="" className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800 text-sm line-clamp-1">{product.name}</div>
                      <div className="text-xs text-slate-500">{product.brand}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-sm text-slate-600">
                  {/* Find category name logic here if needed */}
                  {product.categoryId === '1' ? 'Telefonlar' : 'Noutbuklar'}
                </td>
                <td className="p-4">
                  <div className="font-semibold text-slate-800 text-sm">{product.cashPrice.toLocaleString()} so'm</div>
                  <div className="text-xs text-primary bg-primary/10 inline-block px-1.5 py-0.5 rounded mt-1">
                    Kredit: {Math.round(product.installmentPrice/12).toLocaleString()} so'm/oy
                  </div>
                </td>
                <td className="p-4">
                  <span className={`text-sm font-semibold ${product.stock > 10 ? 'text-emerald-600' : 'text-orange-500'}`}>
                    {product.stock} dona
                  </span>
                </td>
                <td className="p-4 text-center">
                  <span className="bg-emerald-100 text-emerald-600 px-2.5 py-1 rounded-md text-xs font-semibold">
                    Faol
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                      <Edit size={16} />
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Placeholder */}
      <div className="p-4 border-t border-slate-200 flex items-center justify-between text-sm text-slate-500">
        <div>Jami 36 ta dan 1-10 ko'rsatilmoqda</div>
        <div className="flex gap-1">
          <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50">Oldingi</button>
          <button className="px-3 py-1 border border-primary bg-primary text-white rounded">1</button>
          <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50">2</button>
          <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50">3</button>
          <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50">Keyingi</button>
        </div>
      </div>
    </div>
  );
};
