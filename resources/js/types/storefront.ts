export type Language = 'en' | 'km';
export type Translations = Record<string, string>;

export interface Variant {
    sku: string;
    price: number;
    color?: string;
    condition?: string;
}

export interface Product {
    sku?: string;
    price?: number;
    image: string;
    name?: string;
    nameKh?: string;
    descEn?: string;
    descKh?: string;
    condition?: string;
    variants?: Variant[];
    specs?: string[];
    gallery?: string[];
}

export interface CatalogCategory {
    category: string;
    items: Product[];
}

export interface StorefrontData {
    T: Record<Language, Translations>;
    D: Record<string, Record<string, string | number>>;
    CATALOG: CatalogCategory[];
}

export interface CategorySummary {
    nameKey: string;
    descriptionKey: string;
    image: string;
    price: number;
}

export interface InsertCategory {
    id: number;
    name: string;
}

export interface StorefrontProps {
    storefrontData: StorefrontData;
    categories: CategorySummary[];
    assetBaseUrl: string;
    insertCategories: InsertCategory[];
}

export interface ProductSearchResult {
    product: Product;
    categoryIndex: number;
}
