import { useMemo, useState } from 'react';
import ProductCard from './ProductCard';
import { matches, searchProduct } from '../../lib/storefront';
import type { CategorySummary, CatalogCategory, Language, ProductSearchResult, Translations } from '../../types/storefront';

interface ProductCatalogProps {
    categories: CategorySummary[];
    catalog: CatalogCategory[];
    translationsByLanguage: Record<Language, Translations>;
    translations: Translations;
    lang: Language;
    onCategorySelect: (categoryIndex: number) => void;
}

export default function ProductCatalog({
    categories,
    catalog,
    translationsByLanguage,
    translations: t,
    lang,
    onCategorySelect,
}: ProductCatalogProps) {
    const [query, setQuery] = useState('');
    const categoryMatches = query.trim()
        ? categories
            .map((_, index) => index)
            .filter((index) => matches([
                translationsByLanguage.km[`n${index + 1}`],
                translationsByLanguage.km[`d${index + 1}`],
                translationsByLanguage.en[`n${index + 1}`],
                translationsByLanguage.en[`d${index + 1}`],
            ].join(' '), query))
        : [];
    const productResults = useMemo<ProductSearchResult[]>(() => {
        if (!query.trim() || categoryMatches.length) return [];
        return catalog.flatMap((category, categoryIndex) =>
            category.items
                .filter((product) => searchProduct(product, query))
                .map((product) => ({ product, categoryIndex })),
        );
    }, [catalog, categoryMatches.length, query]);

    return (
        <section id="acc">
            <div className="wrap">
                <h2>{t.acc_h}</h2>
                <p className="sub">{t.acc_sub}</p>
                <input
                    className="search"
                    type="search"
                    value={query}
                    placeholder={t.ph}
                    onChange={(event) => setQuery(event.target.value)}
                    autoComplete="off"
                />
                {!query.trim() || categoryMatches.length ? (
                    <div className="grid">
                        {categories.map((category, index) => {
                            if (query.trim() && !categoryMatches.includes(index)) return null;
                            return (
                                <button
                                    className="item"
                                    key={category.nameKey}
                                    type="button"
                                    onClick={() => onCategorySelect(index)}
                                >
                                    <div className="pic"><img src={category.image} alt="" loading="lazy" /></div>
                                    <div className="info">
                                        <h3>{t[category.nameKey]}</h3>
                                        <p>{t[category.descriptionKey]}</p>
                                        <span className="price"><span>{t.from}</span> ${category.price}</span>
                                        <span className="more">{t.more}</span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                ) : productResults.length ? (
                    <div className="cgrid">
                        {productResults.map(({ product, categoryIndex }) => (
                            <ProductCard
                                key={product.name ?? product.sku}
                                product={product}
                                categoryIndex={categoryIndex}
                                lang={lang}
                                translations={t}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="nores">{t.nores}</p>
                )}
            </div>
        </section>
    );
}
