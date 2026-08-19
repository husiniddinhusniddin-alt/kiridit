import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useAppStore } from '../../store/useAppStore';

export const Checkout = () => {
  const navigate = useNavigate();
  const { items, getSubtotal, clearCart } = useCartStore();
  const { addOrder } = useAppStore();
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [orderId, setOrderId] = React.useState('');

  const total = getSubtotal();

  // Redirect if cart is empty and not in success state
  React.useEffect(() => {
    if (items.length === 0 && !isSuccess) {
      navigate('/savat');
    }
  }, [items, isSuccess, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      const generatedId = `ORD-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);
      setIsSuccess(true);
      clearCart();
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-10 border border-slate-200 max-w-md w-full text-center">
          <div className="w-24 h-24 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Zakazingiz qabul qilindi!</h2>
          <p className="text-slate-500 mb-6">Tez orada operatorlarimiz siz bilan bog'lanishadi.</p>
          
          <div className="bg-slate-50 rounded-xl p-4 mb-8">
            <div className="text-sm text-slate-500 mb-1">Buyurtma raqami:</div>
            <div className="text-2xl font-mono font-bold text-slate-800">#{orderId}</div>
          </div>
          
          <div className="flex flex-col gap-3">
            <button 
              onClick={() => navigate('/profil/zakazlar')}
              className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-hover transition-colors"
            >
              Buyurtmalarni ko'rish
            </button>
            <button 
              onClick={() => navigate('/')}
              className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-200 transition-colors"
            >
              Bosh sahifaga qaytish
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">Buyurtmani rasmiylashtirish</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Form */}
          <div className="flex-1 bg-white rounded-3xl p-6 lg:p-10 border border-slate-200">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Info */}
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">Shaxsiy ma'lumotlar</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">F.I.Sh.</label>
                    <input type="text" required placeholder="Ism Familiya" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Telefon raqam</label>
                    <input type="tel" required placeholder="+998" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary outline-none" />
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">Yetkazib berish manzili</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Viloyat</label>
                    <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary outline-none">
                      <option>Toshkent shahri</option>
                      <option>Toshkent viloyati</option>
                      <option>Andijon viloyati</option>
                      <option>Farg'ona viloyati</option>
                      <option>Namangan viloyati</option>
                      <option>Samarqand viloyati</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Tuman / Shahar</label>
                    <input type="text" required placeholder="Tuman nomini kiriting" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary outline-none" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">To'liq manzil</label>
                    <textarea required rows={2} placeholder="Ko'cha, uy raqami, mo'ljal..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary outline-none resize-none"></textarea>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">To'lov usuli</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex items-start gap-3 p-4 border border-primary bg-primary/5 rounded-xl cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-8 h-8 bg-primary rounded-bl-xl flex items-center justify-center text-white">
                      <CheckCircle size={16} />
                    </div>
                    <input type="radio" name="payment" defaultChecked className="mt-1" />
                    <div>
                      <div className="font-bold text-slate-800">Naqd pul / Karta</div>
                      <div className="text-sm text-slate-500">Yetkazib berilganda to'lash</div>
                    </div>
                  </label>
                  <label className="flex items-start gap-3 p-4 border border-slate-200 hover:border-primary/50 rounded-xl cursor-pointer transition-colors">
                    <input type="radio" name="payment" className="mt-1" />
                    <div>
                      <div className="font-bold text-slate-800">Muddatli to'lov</div>
                      <div className="text-sm text-slate-500">Onlayn rasmiylashtirish</div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Qo'shimcha izoh (ixtiyoriy)</label>
                <textarea rows={3} placeholder="Kuryer uchun izoh yoki qo'shimcha ma'lumotlar" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary outline-none resize-none"></textarea>
              </div>

              <div className="pt-4 flex justify-end">
                <button type="submit" className="bg-primary hover:bg-primary-hover text-white font-bold py-4 px-12 rounded-xl text-lg shadow-lg shadow-primary/30 transition-colors">
                  Zakaz berish
                </button>
              </div>
            </form>
          </div>

          {/* Right Sidebar */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-slate-800 mb-6 pb-4 border-b border-slate-100">Savatdagi mahsulotlar</h2>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
                {items.map(item => (
                  <div key={item.productId} className="flex gap-4">
                    <div className="w-16 h-16 rounded-lg bg-slate-50 p-1 border border-slate-100 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800 line-clamp-2 leading-snug mb-1">{item.name}</div>
                      <div className="text-xs text-slate-500">{item.quantity} dona x {item.price.toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-3 mb-6 pt-6 border-t border-slate-100">
                <div className="flex justify-between text-slate-600 text-sm">
                  <span>Mahsulotlar narxi:</span>
                  <span className="font-medium text-slate-800">{total.toLocaleString()} so'm</span>
                </div>
                <div className="flex justify-between text-slate-600 text-sm">
                  <span>Yetkazib berish:</span>
                  <span className="font-medium text-emerald-600">Bepul</span>
                </div>
              </div>
              
              <div className="flex justify-between items-end pt-4 border-t border-slate-100">
                <span className="font-bold text-slate-800">Umumiy summa:</span>
                <span className="text-2xl font-bold text-primary">{total.toLocaleString()} so'm</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
