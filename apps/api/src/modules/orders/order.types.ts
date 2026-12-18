
export type Cents = number; 

export type OrderExtra = {
    name: string;
    price: Cents;
};

export type OrderItem = {
    productName: string;
    unitPrice: Cents;
    quantity: number;
    extras: OrderExtra[];
}