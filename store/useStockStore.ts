import { create } from "zustand"
import { Stock } from "@/types/stock"

type StockState = {
  stock: Stock | null
  setStock: (stock: Stock) => void
}

export const useStockStore = create<StockState>((set) => ({
  stock: null,
  setStock: (stock) => set({ stock })
}))
