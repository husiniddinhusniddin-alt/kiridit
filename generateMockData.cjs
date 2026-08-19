const fs = require('fs');

const categories = [
  { id: '1', name: 'Telefonlar', slug: 'telefonlar', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=300' },
  { id: '2', name: 'Noutbuklar', slug: 'noutbuklar', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=300' },
  { id: '3', name: 'Televizorlar', slug: 'televizorlar', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=300' },
  { id: '4', name: 'Muzlatkichlar', slug: 'muzlatkichlar', image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?q=80&w=300' },
  { id: '5', name: 'Kir yuvish mashinalari', slug: 'kir-yuvish-mashinalari', image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=300' },
  { id: '6', name: 'Mebel', slug: 'mebel', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=300' },
  { id: '7', name: 'Maishiy texnika', slug: 'maishiy-texnika', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=300' },
  { id: '8', name: 'Aksessuarlar', slug: 'aksessuarlar', image: 'https://images.unsplash.com/photo-1572569438068-4098d8f24cc3?q=80&w=300' },
];

const brands = ['Apple', 'Samsung', 'Xiaomi', 'LG', 'Artel', 'HP', 'Asus', 'Acer'];

const products = [];
let productId = 1;

categories.forEach(category => {
  for (let i = 0; i < 4; i++) {
    const brand = brands[Math.floor(Math.random() * brands.length)];
    const price = Math.floor(Math.random() * 10000000) + 1000000;
    const hasDiscount = Math.random() > 0.7;
    const discount = hasDiscount ? Math.floor(price * 0.1) : 0;
    
    products.push({
      id: productId.toString(),
      name: `${brand} ${category.name.slice(0, 5)} Pro Max ${i + 1}`,
      categoryId: category.id,
      brand: brand,
      description: `Bu ${brand} tomonidan ishlab chiqarilgan zamonaviy ${category.name}. Juda sifatli va hamyonbop.`,
      specifications: {
        'Rangi': 'Qora',
        'Kafolat': '1 yil',
        'Ishlab chiqaruvchi': brand
      },
      images: [
        category.image,
        category.image,
      ],
      stock: Math.floor(Math.random() * 50) + 5,
      cashPrice: price,
      installmentPrice: price + (price * 0.2), // 20% markup for installment
      discount: discount,
      isAvailableForInstallment: true,
      isPopular: Math.random() > 0.5,
      isNew: Math.random() > 0.7,
      isRecommended: Math.random() > 0.6,
      createdAt: new Date().toISOString(),
    });
    productId++;
  }
});

const customers = [];
for (let i = 1; i <= 20; i++) {
  customers.push({
    id: i.toString(),
    fullName: `Mijoz ${i}`,
    phone: `+99890${Math.floor(Math.random() * 9000000) + 1000000}`,
    address: `Toshkent shahar, Yunusobod tumani, ${i}-uy`,
    createdAt: new Date().toISOString(),
  });
}

const orders = [];
for (let i = 1; i <= 20; i++) {
  orders.push({
    id: `ORD-2026-${String(i).padStart(6, '0')}`,
    customerId: Math.floor(Math.random() * 20 + 1).toString(),
    items: [
      {
        productId: Math.floor(Math.random() * 30 + 1).toString(),
        quantity: 1,
        price: 5000000,
      }
    ],
    totalAmount: 5000000,
    status: i % 2 === 0 ? 'Yetkazildi' : 'Yangi',
    paymentType: i % 3 === 0 ? 'Naqd' : 'Kredit',
    createdAt: new Date().toISOString(),
  });
}

const fileContent = `export const categories = ${JSON.stringify(categories, null, 2)};\n\nexport const products = ${JSON.stringify(products, null, 2)};\n\nexport const customers = ${JSON.stringify(customers, null, 2)};\n\nexport const orders = ${JSON.stringify(orders, null, 2)};\n`;

fs.writeFileSync('src/api/mockData.ts', fileContent);
console.log('Mock data generated successfully!');
