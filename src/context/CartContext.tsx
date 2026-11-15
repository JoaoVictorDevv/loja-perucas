"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { CartItem, CartStorageState } from "@/types/cart";
import { Product } from "@/types/product";
import { PLACEHOLDER_PRODUCTS } from "@/data/placeholders";
import {
  CART_STORAGE_KEY,
  CURRENT_CART_VERSION,
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart,
  calculateTotalCount,
  calculateSubtotalIfAvailable,
  parseCartStorage,
  reconcileCartWithCatalog,
} from "@/lib/cartLogic";

interface CartContextType {
  items: CartItem[];
  totalCount: number;
  subtotal: number | null; // null se algum item for "Sob consulta"
  isDrawerOpen: boolean;
  hasUnavailableItems: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItem, "id">) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: (confirmMessage?: string) => boolean;
  reconcileCatalog: (activeProducts: Product[]) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [hasUnavailableItems, setHasUnavailableItems] = useState(false);

  // Carrega carrinho do localStorage ao montar
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        const loadedItems = parseCartStorage(stored);
        const reconciled = reconcileCartWithCatalog(loadedItems, PLACEHOLDER_PRODUCTS);
        setItems(reconciled.updatedItems);
        setHasUnavailableItems(reconciled.hasUnavailableItems);
      }
    } catch (err) {
      console.error("Falha ao inicializar carrinho:", err);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Salva no localStorage sempre que houver alteração
  useEffect(() => {
    if (!isHydrated) return;
    try {
      const state: CartStorageState = {
        version: CURRENT_CART_VERSION,
        items,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error("Falha ao persistir carrinho:", err);
    }
  }, [items, isHydrated]);

  // Sincronização em tempo real entre abas do navegador
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === CART_STORAGE_KEY && e.newValue) {
        const updated = parseCartStorage(e.newValue);
        const reconciled = reconcileCartWithCatalog(updated, PLACEHOLDER_PRODUCTS);
        setItems(reconciled.updatedItems);
        setHasUnavailableItems(reconciled.hasUnavailableItems);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (newItem: Omit<CartItem, "id">) => {
      setItems((prev) => addItemToCart(prev, newItem));
      setIsDrawerOpen(true); // Abre o drawer automaticamente para feedback
    },
    []
  );

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    setItems((prev) => updateItemQuantity(prev, itemId, quantity));
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setItems((prev) => removeItemFromCart(prev, itemId));
  }, []);

  const clearCart = useCallback(
    (confirmMessage = "Deseja realmente limpar todos os itens do carrinho?") => {
      if (window.confirm(confirmMessage)) {
        setItems([]);
        return true;
      }
      return false;
    },
    []
  );

  const reconcileCatalog = useCallback((activeProducts: Product[]) => {
    setItems((prev) => {
      const { updatedItems, hasUnavailableItems: hasUnavail } = reconcileCartWithCatalog(
        prev,
        activeProducts
      );
      if (hasUnavail) {
        setHasUnavailableItems(true);
      }
      return updatedItems;
    });
  }, []);

  const totalCount = calculateTotalCount(items);
  const subtotal = calculateSubtotalIfAvailable(items);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        isDrawerOpen,
        hasUnavailableItems,
        openDrawer,
        closeDrawer,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        reconcileCatalog,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart deve ser utilizado dentro de um <CartProvider />");
  }
  return context;
}
