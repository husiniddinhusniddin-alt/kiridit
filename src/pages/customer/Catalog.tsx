import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, ChevronDown } from 'lucide-react';
import { ProductCard } from '../../components/ui/ProductCard';
import { products, categories } from '../../api/mockData';

export const Catalog = () => {
  const [searchParams] = useSearchParams();
  const categorySlug = searchParams.get('category');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categorySlug || 'all');
  
  // Filter products
  const filteredProducts = products.filter(product => {
    // Category filter
    if (selectedCategory !== 'all') {
      const category = categories.find(c => c.slug === selectedCategory);
      if (category && product.categoryId !== category.id) return false;
    }
    
    // Search filter
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    return true;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Katalog</h1>
        <p className="text-slate-500">Barcha mahsulotlar ro'yxati</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar / Filters */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sticky top-24">
            <div className="flex items-center gap-2 font-bold text-lg mb-6 border-b border-slate-100 pb-4">
              <Filter size={20} />
              Filtrlar
            </div>
            
            <div className="mb-6">
              <h3 className="font-semibold text-slate-800 mb-3">Kategoriyalar</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="radio" 
                    name="category" 
                    value="all"
                    checked={selectedCategory === 'all'}
                    onChange={() => setSelectedCategory('all')}
                    className="w-4 h-4 text-primary focus:ring-primary"
                  />
                  <span className="text-slate-600">Barchasi</span>
                </label>
                {categories.map(cat => (
                  <label key={cat.id} className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="radio" 
                      name="category" 
                      value={cat.slug}
                      checked={selectedCategory === cat.slug}
                      onChange={() => setSelectedCategory(cat.slug)}
                      className="w-4 h-4 text-primary focus:ring-primary"
                    />
                    <span className="text-slate-600">{cat.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-slate-800 mb-3">Narx (so'm)</h3>
              <div className="flex items-center gap-2">
                <input type="number" placeholder="Dan" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:border-primary" />
                <span className="text-slate-400">-</span>
                <input type="number" placeholder="Gacha" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:border-primary" />
              </div>
            </div>

            <button className="w-full bg-primary text-white py-2.5 rounded-xl font-medium hover:bg-primary-hover transition-colors">
              Qo'llash
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Top Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 mb-6 flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Mahsulotlarni izlash..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary focus:bg-white transition-colors"
              />
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <span className="text-sm text-slate-500 whitespace-nowrap">Saralash:</span>
              <button className="flex items-center justify-between gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50 w-full sm:w-auto">
                Ommabop <ChevronDown size={16} />
              </button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={{
                    ...product,
                    price: product.cashPrice
                  }} 
                />
              ))
            ) : (
              <div className="col-span-full py-12 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={32} className="text-slate-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">Mahsulot topilmadi</h3>
                <p className="text-slate-500">Boshqa kalit so'z bilan izlab ko'ring yoki filtrlarni o'zgartiring.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
