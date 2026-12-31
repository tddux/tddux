import { resolve } from '@/container';

export interface Order {
  readonly customer: string;
  readonly country: string;
  readonly amount: number;
}

export function quote(order: Order): number {
  const tax = resolve('taxes').percentFor(order.country);

  return order.amount + (order.amount * tax) / 100;
}
