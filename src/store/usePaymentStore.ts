import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type PaymentMethodType =
  | "upi_gpay"
  | "upi_phonepe"
  | "upi_paytm"
  | "upi_bhim"
  | "upi_id"
  | "credit_card"
  | "debit_card"
  | "paytm_wallet"
  | "phonepe_wallet"
  | "cod";

export interface PaymentMethod {
  type: PaymentMethodType;
  label: string;
  icon: string;
  details?: string;
}

interface PaymentState {
  selectedMethod: PaymentMethod | null;
  upiId: string;
  setPaymentMethod: (method: PaymentMethod) => void;
  setUpiId: (id: string) => void;
  clearPayment: () => void;
}

export const usePaymentStore = create<PaymentState>()(
  persist(
    (set) => ({
      selectedMethod: null,
      upiId: "",

      setPaymentMethod: (method) => set({ selectedMethod: method }),

      setUpiId: (id) => set({ upiId: id }),

      clearPayment: () => set({ selectedMethod: null, upiId: "" }),
    }),
    {
      name: "payment-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
