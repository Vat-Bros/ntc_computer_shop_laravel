import type { Product } from '../types/storefront';

export const PHONE_NUMBER = '+85599556799';
const TELEGRAM_URL = 'https://t.me/ntc_computer';

export function telegramLink(message: string) {
    return `${TELEGRAM_URL}?text=${encodeURIComponent(message)}`;
}

export function productPrices(product: Product) {
    return product.variants?.map((variant) => variant.price) ?? [product.price ?? 0];
}

export function productCodes(product: Product) {
    return product.variants?.map((variant) => variant.sku) ?? [product.sku ?? ''];
}

export function searchProduct(product: Product, query: string) {
    return matches([
        product.name,
        product.nameKh,
        product.descEn,
        product.descKh,
        ...productPrices(product).map(String),
        ...productCodes(product),
        ...(product.specs ?? []),
    ].join(' '), query);
}

export function matches(text: string, query: string) {
    const normalized = text.normalize('NFKC').toLowerCase();
    return query
        .normalize('NFKC')
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
        .every((word) => normalized.includes(word));
}
