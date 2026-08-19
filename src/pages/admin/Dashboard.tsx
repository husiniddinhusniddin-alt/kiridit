import React from 'react';
import { 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  CreditCard,
  DollarSign,
  AlertTriangle,
  Package
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const Dashboard = () => {
  const { orders } = useAppStore();
  const StatCard = ({ title, value, subtitle, icon: Icon, color }: any) => (
    <div className="bg-white rounded-2xl p-6 border border-slate-200">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${color}`}>
          <Icon size={24} />
        </div>
        <span className="text-sm font-semibold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-md flex items-center gap-1">
          <TrendingUp size={14} /> +12%
        </span>
      </div>
      <div>
        <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
        <div className="text-2xl font-bold text-slate-800 mb-1">{value}</div>
        <p className="text-xs text-slate-400">{subtitle}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Boshqaruv paneli</h1>
          <p className="text-slate-500">Kredit do'koni bo'yicha umumiy statistika.</p>
        </div>
        <div className="flex gap-2">
          <select className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-700 outline-none">
            <option>Bugun</option>
            <option>Shu hafta</option>
            <option>Shu oy</option>
            <option>Yil</option>
          </select>
          <button className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
            Hisobot yuklab olish
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Bugungi savdo" 
          value="45,200,000 so'm" 
          subtitle="Keçagi kunga nisbatan +5.2%" 
          icon={DollarSign}
          color="bg-emerald-500"
        />
        <StatCard 
          title="Faol kreditlar" 
          value="1,248 ta" 
          subtitle="Jami 8,5 mlrd so'm" 
          icon={CreditCard}
          color="bg-primary"
        />
        <StatCard 
          title="Yangi zakazlar" 
          value="34 ta" 
          subtitle="O'rtacha chek: 4,1 mln so'm" 
          icon={ShoppingCart}
          color="bg-blue-500"
        />
        <StatCard 
          title="Qarzdorlik" 
          value="125,000,000 so'm" 
          subtitle="Muddati o'tgan (12 ta mijoz)" 
          icon={AlertTriangle}
          color="bg-red-500"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-800">So'nggi buyurtmalar</h2>
            <button className="text-primary text-sm font-semibold hover:underline">Barchasini ko'rish</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-sm text-slate-500">
                  <th className="py-3 px-4 font-medium">Buyurtma ID</th>
                  <th className="py-3 px-4 font-medium">Mijoz</th>
                  <th className="py-3 px-4 font-medium">Summa</th>
                  <th className="py-3 px-4 font-medium">To'lov turi</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map(order => (
                  <tr key={order.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 text-sm font-semibold text-slate-800">{order.id}</td>
                    <td className="py-3 px-4 text-sm text-slate-600">Mijoz {order.customerId}</td>
                    <td className="py-3 px-4 text-sm font-semibold text-slate-800">{order.totalAmount.toLocaleString()} so'm</td>
                    <td className="py-3 px-4 text-sm">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                        order.paymentType === 'Kredit' ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {order.paymentType}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold ${
                        order.status === 'Yangi' ? 'bg-blue-100 text-blue-600' : 
                        order.status === 'Yetkazildi' ? 'bg-emerald-100 text-emerald-600' : 
                        'bg-orange-100 text-orange-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions & Small Stats */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Tezkor amallar</h2>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white py-2.5 rounded-lg font-medium transition-colors">
                <Package size={18} /> Yangi mahsulot qo'shish
              </button>
              <button className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-lg font-medium transition-colors">
                <Users size={18} /> Yangi mijoz ro'yxatga olish
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-slate-700 p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CreditCard size={80} />
            </div>
            <h2 className="text-lg font-bold mb-1 relative z-10">Kredit arizalari</h2>
            <p className="text-slate-400 text-sm mb-4 relative z-10">Kutayotgan yangi arizalar soni</p>
            <div className="text-4xl font-bold mb-4 relative z-10">14 ta</div>
            <button className="w-full bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-lg font-medium backdrop-blur-sm transition-colors relative z-10">
              Arizalarni ko'rish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
