import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, Clock, CreditCard } from 'lucide-react';
import { ProductCard } from '../../components/ui/ProductCard';
import { CategoryCard } from '../../components/ui/CategoryCard';
import { products, categories } from '../../api/mockData';

export const Home = () => {
  const popularProducts = products.filter(p => p.isPopular).slice(0, 4);
  const newProducts = products.filter(p => p.isNew).slice(0, 4);
  const discountProducts = products.filter(p => p.discount > 0).slice(0, 4);

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary-300 font-semibold text-sm mb-6 border border-primary/30">
              Muddatli to'lovga xarid qiling
            </span>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Orzuingizdagi texnikani <span className="text-primary">bugunoq</span> oling
            </h1>
            <p className="text-lg text-slate-300 mb-8">
              Boshlang'ich to'lovsiz, kafillarsiz va ortiqcha hujjatlarsiz muddatli to'lovga xarid qiling. Barchasi onlayn va tez.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/katalog" className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-bold transition-colors flex items-center gap-2">
                Katalogga o'tish <ArrowRight size={20} />
              </Link>
              <Link to="/kredit" className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-8 py-4 rounded-xl font-bold transition-colors">
                Shartlar bilan tanishish
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:block">
            {/* Abstract Hero Illustration/Image Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800&auto=format&fit=crop" 
              alt="Laptops and Phones" 
              className="relative z-10 w-full h-[500px] object-cover rounded-3xl shadow-2xl border border-slate-700/50"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Kategoriyalar</h2>
          <Link to="/katalog" className="text-primary font-medium hover:underline flex items-center gap-1">
            Barchasi <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map(category => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Popular Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Ommabop mahsulotlar</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {popularProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={{
                ...product,
                price: product.cashPrice
              }} 
            />
          ))}
        </div>
      </section>

      {/* Advantages */}
      <section className="bg-white border-y border-slate-200 py-16 mt-8">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Nima uchun aynan biz?</h2>
            <p className="text-slate-500">Biz mijozlarimizga eng yaxshi xizmat va qulayliklarni taqdim etamiz.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                <CreditCard size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Qulay muddatli to'lov</h3>
              <p className="text-slate-500 text-sm">Boshlang'ich to'lovsiz, 12 oygacha bo'lib to'lash imkoniyati</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-6">
                <Truck size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Bepul yetkazib berish</h3>
              <p className="text-slate-500 text-sm">O'zbekiston bo'ylab barcha viloyatlarga tez va bepul yetkazib beramiz</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-emerald-500/10 text-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Kafolatlangan sifat</h3>
              <p className="text-slate-500 text-sm">Barcha mahsulotlar uchun 1 yildan 3 yilgacha rasmiy kafolat</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-purple-500/10 text-purple-500 rounded-2xl flex items-center justify-center mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Tezkor rasmiylashtirish</h3>
              <p className="text-slate-500 text-sm">Kreditni bor-yo'g'i 10 daqiqa ichida onlayn rasmiylashtiring</p>
            </div>
          </div>
        </div>
      </section>

      {/* Discount Products */}
      {discountProducts.length > 0 && (
        <section className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Chegirmadagi mahsulotlar</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {discountProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={{
                  ...product,
                  price: product.cashPrice
                }} 
              />
            ))}
          </div>
        </section>
      )}
      
      {/* New Products */}
      {newProducts.length > 0 && (
        <section className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Yangi kelgan mahsulotlar</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={{
                  ...product,
                  price: product.cashPrice
                }} 
              />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
