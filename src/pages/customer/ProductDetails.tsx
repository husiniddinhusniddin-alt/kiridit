import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingCart, ShieldCheck, Truck, RotateCcw, ChevronRight } from 'lucide-react';
import { products } from '../../api/mockData';
import { useCartStore } from '../../store/useCartStore';
import { useAppStore } from '../../store/useAppStore';

export const ProductDetails = () => {
  const { id } = useParams();
  const { addItem } = useCartStore();
  const { addCredit } = useAppStore();
  const product = products.find(p => p.id === id);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [installmentMonths, setInstallmentMonths] = useState(12);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Mahsulot topilmadi</h2>
        <Link to="/katalog" className="text-primary hover:underline">Katalogga qaytish</Link>
      </div>
    );
  }

  const initialPayment = product.cashPrice * 0.1; // 10% initial payment assumption
  const creditAmount = product.installmentPrice - initialPayment;
  const monthlyPayment = Math.round(creditAmount / installmentMonths);

  const handleCreditSubmit = () => {
    // Add logic to save credit app
    const newId = `APP-${Math.floor(Math.random() * 10000)}`;
    addCredit({
      id: newId,
      customer: 'Mijoz ' + newId,
      phone: '+998 90 000 00 00',
      product: product.name,
      amount: product.installmentPrice,
      initial: Math.round(product.installmentPrice * 0.1),
      months: installmentMonths,
      status: 'Kutilmoqda',
      date: new Date().toISOString()
    });
    setCreditModal(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
          <Link to="/" className="hover:text-primary">Bosh sahifa</Link>
          <ChevronRight size={16} />
          <Link to="/katalog" className="hover:text-primary">Katalog</Link>
          <ChevronRight size={16} />
          <span className="text-slate-800">{product.name}</span>
        </div>

        <div className="bg-white rounded-3xl p-6 lg:p-10 border border-slate-200">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left: Images */}
            <div className="w-full lg:w-1/2">
              <div className="aspect-square bg-slate-50 rounded-2xl mb-4 overflow-hidden border border-slate-100 p-8 flex items-center justify-center relative">
                {product.discount > 0 && (
                  <span className="absolute top-6 left-6 z-10 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-lg">
                    -{product.discount}%
                  </span>
                )}
                <button className="absolute top-6 right-6 z-10 p-3 bg-white shadow-sm rounded-full text-slate-400 hover:text-red-500 transition-colors">
                  <Heart size={24} />
                </button>
                <img 
                  src={product.images[selectedImage]} 
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 rounded-xl border-2 p-2 bg-slate-50 ${selectedImage === idx ? 'border-primary' : 'border-transparent'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Details */}
            <div className="w-full lg:w-1/2 flex flex-col">
              <h1 className="text-3xl font-bold text-slate-800 mb-2">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm text-slate-500">Brend: <span className="font-semibold text-slate-800">{product.brand}</span></span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span className="text-sm text-slate-500">Omborda: <span className="font-semibold text-emerald-600">{product.stock > 0 ? 'Mavjud' : 'Tugagan'}</span></span>
              </div>

              {/* Price */}
              <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100">
                <div className="text-sm text-slate-500 mb-1">Naqd narxi:</div>
                <div className="flex items-end gap-3 mb-6">
                  {product.discount ? (
                    <>
                      <span className="text-xl text-slate-400 line-through">
                        {product.cashPrice.toLocaleString()} so'm
                      </span>
                      <span className="text-4xl font-bold text-slate-900">
                        {(product.cashPrice - (product.cashPrice * (product.discount / 100))).toLocaleString()} so'm
                      </span>
                    </>
                  ) : (
                    <span className="text-4xl font-bold text-slate-900">
                      {product.cashPrice.toLocaleString()} so'm
                    </span>
                  )}
                </div>
                
                <div className="flex gap-4">
                  <button className="flex-1 bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/30">
                    <ShoppingCart size={22} />
                    Savatga qo'shish
                  </button>
                </div>
              </div>

              {/* Credit Calculator */}
              {product.isAvailableForInstallment && (
                <div className="border border-primary/20 bg-primary/5 rounded-2xl p-6 mb-8">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <span className="bg-primary text-white w-6 h-6 rounded flex items-center justify-center text-xs">C</span>
                    Muddatli to'lov kalkulyatori
                  </h3>
                  
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600">To'lov muddati:</span>
                      <span className="font-bold text-slate-800">{installmentMonths} oy</span>
                    </div>
                    <input 
                      type="range" 
                      min="3" 
                      max="24" 
                      step="3"
                      value={installmentMonths}
                      onChange={(e) => setInstallmentMonths(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-2">
                      <span>3</span>
                      <span>6</span>
                      <span>9</span>
                      <span>12</span>
                      <span>15</span>
                      <span>18</span>
                      <span>21</span>
                      <span>24</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white p-3 rounded-xl border border-primary/10">
                      <div className="text-xs text-slate-500 mb-1">Boshlang'ich to'lov</div>
                      <div className="font-bold text-slate-800">{initialPayment.toLocaleString()} so'm</div>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-primary/10">
                      <div className="text-xs text-slate-500 mb-1">Oylik to'lov</div>
                      <div className="font-bold text-primary">{monthlyPayment.toLocaleString()} so'm</div>
                    </div>
                  </div>
                  
                  <Link to="/buyurtma?type=credit" className="block w-full bg-slate-900 hover:bg-slate-800 text-white text-center py-3.5 rounded-xl font-bold transition-colors">
                    Muddatli to'lovga olish
                  </Link>
                </div>
              )}

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-8 mt-auto">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center flex-shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">Kafolat</h4>
                    <p className="text-xs text-slate-500">1 yil rasmiy kafolat</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center flex-shrink-0">
                    <Truck size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">Yetkazib berish</h4>
                    <p className="text-xs text-slate-500">O'zbekiston bo'ylab 1-3 kun</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center flex-shrink-0">
                    <RotateCcw size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">Qaytarish</h4>
                    <p className="text-xs text-slate-500">10 kun ichida qaytarish</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Specs & Description */}
        <div className="mt-8 bg-white rounded-3xl p-6 lg:p-10 border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Mahsulot haqida</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Tavsif</h3>
              <p className="text-slate-600 leading-relaxed">{product.description}</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Xususiyatlar</h3>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                {Object.entries(product.specifications || {}).map(([key, value], idx) => (
                  <div key={key} className={`flex p-4 ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'} border-b border-slate-100 last:border-0`}>
                    <div className="w-1/2 text-slate-500 font-medium">{key}</div>
                    <div className="w-1/2 text-slate-800 font-semibold">{String(value)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
