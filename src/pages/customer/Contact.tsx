import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12 animate-fade-in">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200">
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Biz bilan aloqa</h1>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Savollaringiz bormi yoki yordam kerakmi? Quyidagi ma'lumotlar orqali biz bilan bog'lanishingiz mumkin. Mutaxassislarimiz sizga tez orada javob berishadi.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Telefon raqamimiz</div>
                  <div className="font-bold text-slate-800">+998 90 123 45 67</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Elektron pochta</div>
                  <div className="font-bold text-slate-800">info@creditstore.uz</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Manzil</div>
                  <div className="font-bold text-slate-800">Toshkent sh., Yunusobod tumani, 1-uy</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-4">Xabar yozish</h3>
              <form className="space-y-4">
                <input type="text" placeholder="Ismingiz" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-primary" />
                <input type="text" placeholder="Telefon raqam" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-primary" />
                <textarea placeholder="Xabaringiz..." rows={4} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-primary resize-none"></textarea>
                <button type="button" className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary-hover transition-colors">
                  Yuborish
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
