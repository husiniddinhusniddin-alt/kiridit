import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';

export const Cart = () => {
  const { items, updateQuantity, removeItem, getSubtotal } = useCartStore();
  
  const subtotal = getSubtotal();
  const delivery = subtotal > 0 ? 0 : 0; // Free delivery
  const total = subtotal + delivery;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingCart className="text-slate-400" size={40} />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Savatingiz bo'sh</h2>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">Savatda hozircha hech narsa yo'q. Katalogga o'tib kerakli mahsulotlarni tanlashingiz mumkin.</p>
        <Link to="/katalog" className="inline-flex items-center justify-center bg-primary text-white font-bold py-4 px-8 rounded-xl hover:bg-primary-hover transition-colors">
          Xaridni boshlash
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">Savat</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1 space-y-4">
            {items.map(item => (
              <div key={item.productId} className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 flex flex-col sm:flex-row gap-6 items-center sm:items-start relative group">
                <button 
                  onClick={() => removeItem(item.productId)}
                  className="absolute top-4 right-4 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={20} />
                </button>
                
                <Link to={`/mahsulot/${item.productId}`} className="w-32 h-32 flex-shrink-0 bg-slate-50 rounded-xl p-2 border border-slate-100 flex items-center justify-center">
                  <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                </Link>
                
                <div className="flex-1 flex flex-col h-full justify-between">
                  <div>
                    <Link to={`/mahsulot/${item.productId}`} className="text-lg font-bold text-slate-800 hover:text-primary mb-2 line-clamp-2 pr-8">
                      {item.name}
                    </Link>
                    {item.isInstallment && (
                      <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-2 py-1 rounded-md mb-4">
                        Muddatli to'lov
                      </span>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                    <div className="flex items-center border border-slate-200 rounded-lg">
                      <button 
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-primary hover:bg-slate-50 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-10 h-10 flex items-center justify-center font-semibold text-slate-800 border-x border-slate-200">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-primary hover:bg-slate-50 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm text-slate-500">Narxi:</div>
                      <div className="text-xl font-bold text-slate-800">
                        {(item.price * item.quantity).toLocaleString()} so'm
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Order Summary */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-slate-800 mb-6 pb-4 border-b border-slate-100">Buyurtma xulosasi</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-slate-600">
                  <span>Mahsulotlar ({items.length}):</span>
                  <span className="font-medium text-slate-800">{subtotal.toLocaleString()} so'm</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Yetkazib berish:</span>
                  <span className="font-medium text-emerald-600">Bepul</span>
                </div>
              </div>
              
              <div className="flex justify-between items-end mb-8 pt-4 border-t border-slate-100">
                <span className="text-lg font-bold text-slate-800">Jami:</span>
                <span className="text-3xl font-bold text-primary">{total.toLocaleString()} so'm</span>
              </div>
              
              <Link to="/buyurtma" className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-colors shadow-lg shadow-primary/30">
                Rasmiylashtirish <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
