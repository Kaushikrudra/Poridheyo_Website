import { formatINR, type Product, type ProductSize } from '../data/products';
import type { CartItem } from '../context/StoreContext';

// Poridheyo Kolkata WhatsApp number for order links
const WHATSAPP_NUMBER = '918697807405';

export function buildGeneralWhatsAppUrl(): string {
  const message = 'Namaskar Poridheyo! I would like to know more about your collection.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildSingleProductWhatsAppUrl(product: Product, size: ProductSize): string {
  const message = [
    `Namaskar Poridheyo! I would like to order:`,
    `• Product: ${product.name}`,
    `• Size: ${size}`,
    `• Price: ${formatINR(product.price)}`,
    ``,
    `Please share availability and delivery details.`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildCartWhatsAppUrl(
  items: Array<{ item: CartItem; product: Product }>,
  subtotal: number
): string {
  const lines = items.map(
    ({ item, product }, index) =>
      `${index + 1}. ${product.name} (Size: ${item.size}) × ${item.quantity} — ${formatINR(
        product.price * item.quantity
      )}`
  );

  const message = [
    `Namaskar Poridheyo! Here is my demo cart order:`,
    ``,
    ...lines,
    ``,
    `Subtotal: ${formatINR(subtotal)}`,
    `Please confirm my order.`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
