import React from 'react';
import { Info, Users, ShieldCheck } from 'lucide-react';

export const About = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12 animate-fade-in">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
            <Info size={32} />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Biz haqimizda</h1>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Biz O'zbekistondagi eng yirik va ishonchli elektronika hamda maishiy texnika onlayn do'konlaridan birimiz. Asosiy maqsadimiz — xaridorlarga sifatli mahsulotlarni qulay narxlarda va hamyonbop muddatli to'lov shartlarida yetkazib berishdir.
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <Users className="text-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-slate-800 mb-2">Mijozlar ishonchi</h3>
                <p className="text-slate-600 text-sm">Biz uchun har bir mijoz qadrli. Biz sifatli xizmat ko'rsatish orqali minglab mijozlarning ishonchini oqlab kelmoqdamiz.</p>
              </div>
            </div>
            
            <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <ShieldCheck className="text-primary flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-slate-800 mb-2">Kafolatlangan sifat</h3>
                <p className="text-slate-600 text-sm">Sotuvdagi barcha mahsulotlarimiz rasmiy kafolatga ega va to'g'ridan-to'g'ri ishlab chiqaruvchilardan keltiriladi.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
