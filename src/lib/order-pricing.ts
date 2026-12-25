import { bulkPrice } from "@/lib/marketplace-data";

/**
 * Works out what one order line is charged, from the saved listing price.
 * Six or more units get the bulk discount; a line can never exceed the stock.
 */
export function priceOrderLine(input: { listPrice: number; qty: number; stock: number; name: string }) {
  if (input.stock < 1) throw new Error(`${input.name} is out of stock.`);
  if (input.qty > input.stock) {
    throw new Error(`Only ${input.stock} of ${input.name} left in stock.`);
  }
  return { unitPrice: Math.round(bulkPrice(input.listPrice, input.qty)) };
}
