import { create } from 'zustand';
import type { Delivery, LogisticsStats } from '../types/logistics.types';
import { MOCK_DELIVERIES } from '../mocks/logistics.mock';
import { useOrdersStore } from '@/modules/orders/store/orders.store';
import { useDriversStore } from '@/modules/drivers/store/drivers.store';

interface LogisticsState {
  deliveries: Delivery[];
  stats: LogisticsStats;
  isLoading: boolean;
  
  // Actions
  fetchDeliveries: () => Promise<void>;
  createDelivery: (orderId: string, orderNumber: string, driverId: string, route: string) => Promise<void>;
  updateDeliveryStatus: (id: string, status: Delivery['status']) => Promise<void>;
}

export const useLogisticsStore = create<LogisticsState>((set, get) => ({
  deliveries: [],
  stats: { 
    pendingDeliveries: 0, 
    completedDeliveries: 0, 
    delayedDeliveries: 0, 
    activeDrivers: 0, 
    averageDeliveryTime: 0, 
    satisfactionScore: 0 
  },
  isLoading: false,

  fetchDeliveries: async () => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const deliveries = MOCK_DELIVERIES;
    
    // Logic for stats
    const stats: LogisticsStats = {
      pendingDeliveries: deliveries.filter(d => d.status === 'PENDING' || d.status === 'PREPARING').length,
      completedDeliveries: deliveries.filter(d => d.status === 'ENTREGADO').length,
      delayedDeliveries: deliveries.filter(d => d.status === 'RETRASADO').length,
      activeDrivers: 0, // Should come from drivers store
      averageDeliveryTime: 45, // Simulation
      satisfactionScore: 4.7 // Simulation
    };
    
    set({ deliveries, stats, isLoading: false });
  },

  createDelivery: async (orderId, orderNumber, driverId, route) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const driver = useDriversStore.getState().getDriverById(driverId);
    if (!driver) throw new Error("Driver not found");

    const newDelivery: Delivery = {
      id: `del${Math.random().toString(36).substr(2, 9)}`,
      companyId: 'comp-01',
      orderId,
      orderNumber,
      driverId,
      driverName: driver.fullName,
      route,
      estimatedTime: '45 min',
      status: 'PENDING',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Business Flow: Update Order Status to PREPARATION
    await useOrdersStore.getState().updateOrderStatus(orderId, 'PREPARACION' as any);
    // Business Flow: Update Driver Status to BUSY
    await useDriversStore.getState().updateDriverStatus(driverId, 'BUSY');
    
    set((state) => ({
      deliveries: [newDelivery, ...state.deliveries],
      isLoading: false
    }));
    
    get().fetchDeliveries();
  },

  updateDeliveryStatus: async (id, status) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const delivery = get().deliveries.find(d => d.id === id);
    
    set((state) => ({
      deliveries: state.deliveries.map(d => d.id === id ? { ...d, status, updatedAt: new Date().toISOString() } : d),
      isLoading: false
    }));

    // If delivered, update Order and Driver
    if (status === 'ENTREGADO' && delivery) {
      await useOrdersStore.getState().updateOrderStatus(delivery.orderId, 'ENTREGADO' as any);
      await useDriversStore.getState().updateDriverStatus(delivery.driverId, 'ACTIVE');
    }
    
    get().fetchDeliveries();
  }
}));
