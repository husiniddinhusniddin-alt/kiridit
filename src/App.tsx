import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layouts
import { CustomerLayout } from './components/layout/CustomerLayout';
import { AdminLayout } from './components/layout/AdminLayout';

// Customer Pages
import { Home } from './pages/customer/Home';
import { Catalog } from './pages/customer/Catalog';
import { ProductDetails } from './pages/customer/ProductDetails';
import { Cart } from './pages/customer/Cart';
import { Checkout } from './pages/customer/Checkout';
import { Dashboard as CustomerDashboard } from './pages/customer/Dashboard';
import { CreditInfo } from './pages/customer/CreditInfo';
import { About } from './pages/customer/About';
import { Contact } from './pages/customer/Contact';
import { CustomerLogin } from './pages/customer/Login';
import { CustomerRegister } from './pages/customer/Register';
import { CustomerProtectedRoute } from './components/layout/CustomerProtectedRoute';

// Admin Pages
import { Dashboard as AdminDashboard } from './pages/admin/Dashboard';
import { Products as AdminProducts } from './pages/admin/Products';
import { Credits as AdminCredits } from './pages/admin/Credits';
import { Orders as AdminOrders } from './pages/admin/Orders';
import { Customers as AdminCustomers } from './pages/admin/Customers';
import { AdminLogin } from './pages/admin/Login';

function App() {
  return (
    <Routes>
      {/* Customer Routes */}
      <Route path="/" element={<CustomerLayout />}>
        <Route index element={<Home />} />
        <Route path="katalog" element={<Catalog />} />
        <Route path="mahsulot/:id" element={<ProductDetails />} />
        <Route path="savat" element={<Cart />} />
        <Route path="buyurtma" element={<Checkout />} />
        <Route path="kredit" element={<CreditInfo />} />
        <Route path="biz-haqimizda" element={<About />} />
        <Route path="aloqa" element={<Contact />} />
        <Route path="login" element={<CustomerLogin />} />
        <Route path="register" element={<CustomerRegister />} />
        
        {/* Protected Customer Routes */}
        <Route element={<CustomerProtectedRoute />}>
          <Route path="profil/*" element={<CustomerDashboard />} />
        </Route>
      </Route>

      {/* Admin Login Route */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="credits" element={<AdminCredits />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
      </Route>
    </Routes>
  );
}

export default App;
