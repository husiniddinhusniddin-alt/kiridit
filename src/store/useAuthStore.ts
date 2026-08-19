import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CustomerData {
  id: string;
  fullName: string;
  phone: string;
}

interface AuthStore {
  isAdminLoggedIn: boolean;
  loginAdmin: () => void;
  logoutAdmin: () => void;
  
  isCustomerLoggedIn: boolean;
  customerData: CustomerData | null;
  loginCustomer: (data: CustomerData) => void;
  logoutCustomer: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAdminLoggedIn: false,
      loginAdmin: () => set({ isAdminLoggedIn: true }),
      logoutAdmin: () => set({ isAdminLoggedIn: false }),
      
      isCustomerLoggedIn: false,
      customerData: null,
      loginCustomer: (data) => set({ isCustomerLoggedIn: true, customerData: data }),
      logoutCustomer: () => set({ isCustomerLoggedIn: false, customerData: null }),
    }),
    { name: 'creditstore-auth' }
  )
);
