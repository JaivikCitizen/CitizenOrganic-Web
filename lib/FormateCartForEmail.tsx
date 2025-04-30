// utils/formatCartForEmail.ts

export interface EmailCartItem {
    name: string;
    quantity: number;
  }
  
  export function formatCartItems(cart: EmailCartItem[]): string {
    return cart
      .map((item, index) => `${index + 1}. ${item.name} — Qty: ${item.quantity}`)
      .join("\n");
  }
  