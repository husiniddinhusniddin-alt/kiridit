import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { orders as initialOrders, customers } from '../api/mockData';

export interface Order {
  id: string;
  customerId: string;
  items: any[];
  totalAmount: number;
  status: string;
  paymentType: string;
  createdAt: string;
}

export interface CreditApplication {
  id: string;
  customer: string;
  phone: string;
  product: string;
  amount: number;
  initial: number;
  months: number;
  status: string;
  date: string;
}

interface AppStore {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: string) => void;
  
  credits: CreditApplication[];
  addCredit: (credit: CreditApplication) => void;
  updateCreditStatus: (creditId: string, status: string) => void;
}

// Initial mock credit applications
const initialCredits = [
  { id: 'APP-1023', customer: customers[0].fullName, phone: customers[0].phone, product: 'iPhone 15 Pro Max', amount: 15000000, initial: 3000000, months: 12, status: 'Kutilmoqda', date: new Date().toISOString() },
  { id: 'APP-1022', customer: customers[1].fullName, phone: customers[1].phone, product: 'MacBook Pro M3', amount: 25000000, initial: 5000000, months: 24, status: 'Tasdiqlandi', date: new Date().toISOString() },
];

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      orders: initialOrders as Order[],
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      updateOrderStatus: (orderId, status) => set((state) => ({
        orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o)
      })),

      credits: initialCredits,
      addCredit: (credit) => set((state) => ({ credits: [credit, ...state.credits] })),
      updateCreditStatus: (creditId, status) => set((state) => ({
        credits: state.credits.map(c => c.id === creditId ? { ...c, status } : c)
      }))
    }),
    { name: 'creditstore-app-data' }
  )
);
