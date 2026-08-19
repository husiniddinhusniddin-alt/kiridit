import React from 'react';
import { Link } from 'react-router-dom';

interface CategoryProps {
  category: {
    id: string;
    name: string;
    slug: string;
    image: string;
  };
}

export const CategoryCard = ({ category }: CategoryProps) => {
  return (
    <Link 
      to={`/katalog?category=${category.slug}`}
      className="group flex flex-col items-center bg-white rounded-2xl p-6 border border-slate-100 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
    >
      <div className="w-24 h-24 mb-4 rounded-full bg-slate-50 flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-300 p-2">
        <img 
          src={category.image} 
          alt={category.name}
          className="w-full h-full object-contain mix-blend-multiply"
        />
      </div>
      <h3 className="font-medium text-slate-800 text-center group-hover:text-primary transition-colors">
        {category.name}
      </h3>
    </Link>
  );
};
