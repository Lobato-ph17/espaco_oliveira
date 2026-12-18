import type { Cents, OrderItem } from "./order.types";

export function calculateItemTotal(item: OrderItem): Cents {
    const extrasTotal = item.extras.reduce((sum, extra) => sum + extra.price, 0);
    return (item.unitPrice + extrasTotal) * item.quantity;
}

export function calculateOrderTotal(items: OrderItem[]): Cents {
    return items.reduce((sum, item) => sum + calculateItemTotal(item), 0);
}