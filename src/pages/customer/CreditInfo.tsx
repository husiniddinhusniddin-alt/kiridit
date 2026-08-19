import React from 'react';
import { CreditCard, CheckCircle, Percent } from 'lucide-react';

export const CreditInfo = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12 animate-fade-in">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
            <CreditCard size={32} />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Muddatli to'lov (Kredit) shartlari</h1>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Bizning do'konimizda barcha mahsulotlarni qulay va oson muddatli to'lov asosida xarid qilishingiz mumkin. Boshlang'ich to'lov va oylik to'lovlar sizning imkoniyatingizga moslashtiriladi.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Percent className="text-primary" size={20} />
                Qulay foizlar
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-slate-600"><CheckCircle size={18} className="text-emerald-500 mt-0.5" /> 3 oydan 24 oygacha muddatli to'lov</li>
                <li className="flex items-start gap-2 text-slate-600"><CheckCircle size={18} className="text-emerald-500 mt-0.5" /> Boshlang'ich to'lovsiz (0%) xarid qilish imkoniyati</li>
                <li className="flex items-start gap-2 text-slate-600"><CheckCircle size={18} className="text-emerald-500 mt-0.5" /> Yashirin to'lovlarsiz toza shartnoma</li>
              </ul>
            </div>
            
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Kerakli hujjatlar</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-slate-600"><CheckCircle size={18} className="text-emerald-500 mt-0.5" /> Faqatgina pasport yoki ID karta</li>
                <li className="flex items-start gap-2 text-slate-600"><CheckCircle size={18} className="text-emerald-500 mt-0.5" /> Plastik karta (ish haqi yoki aylanma)</li>
                <li className="flex items-start gap-2 text-slate-600"><CheckCircle size={18} className="text-emerald-500 mt-0.5" /> Rasmiylashtirish uchun 5 daqiqa kifoya</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
