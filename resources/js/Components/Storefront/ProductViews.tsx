import ProductCard from './ProductCard';
import { useState } from 'react';
import { matches } from '../../lib/storefront';
import type { CatalogCategory, Language, Translations } from '../../types/storefront';

interface ProductViewsProps {
    catalog: CatalogCategory[];
    translations: Translations;
    lang: Language;
}

export function AllProducts({
    catalog,
    translations: t,
    lang,
    onBack,
    onCategorySelect,
}: ProductViewsProps & {
    onBack: () => void;
    onCategorySelect: (categoryIndex: number) => void;
}) {
    return (
        <div className="wrap" id="allview">
            <button id="back" type="button" onClick={onBack}>{t.back}</button>
            <h2>{t.all_h}</h2>
            <AllProductsList
                catalog={catalog}
                translations={t}
                lang={lang}
                onCategorySelect={onCategorySelect}
            />
        </div>
    );
}

function AllProductsList({
    catalog,
    translations: t,
    lang,
    onCategorySelect,
}: ProductViewsProps & { onCategorySelect: (categoryIndex: number) => void }) {
    const [query, setQuery] = useState('');
    const visibleCategories = catalog.map((category, index) => ({
        category,
        index,
        products: category.items.filter((product) =>
            !query.trim() || matches([
                product.name,
                product.nameKh,
                product.descEn,
                product.descKh,
                ...(product.specs ?? []),
            ].join(' '), query),
        ),
    })).filter(({ products }) => !query.trim() || products.length > 0);

    return (
        <>
            <input className="search" type="search" value={query} placeholder={t.all_ph} onChange={(event) => setQuery(event.target.value)} />
            {query.trim() && visibleCategories.length === 0 && <p className="nores">{t.nores}</p>}
            {visibleCategories.map(({ category, index, products }) => (
                <section className="all-category" key={category.category}>
                    <div className="all-category-heading">
                        <h3>
                            <button type="button" onClick={() => onCategorySelect(index)}>
                                {t[`n${index + 1}`] ?? category.category} →
                            </button>
                        </h3>
                        <p>{t[`d${index + 1}`] ?? ''}</p>
                    </div>
                    <div className="cgrid all-products-grid">
                        {products.map((product) => (
                            <ProductCard
                                key={product.name ?? product.sku}
                                product={product}
                                categoryIndex={index}
                                lang={lang}
                                translations={t}
                            />
                        ))}
                    </div>
                </section>
            ))}
        </>
    );
}

export function CategoryProducts({
    catalog,
    categoryIndex,
    translations: t,
    lang,
    onBack,
}: ProductViewsProps & { categoryIndex: number; onBack: () => void }) {
    const category = catalog[categoryIndex];
    if (!category) return null;

    return (
        <div className="wrap" id="catview">
            <button id="cback" type="button" onClick={onBack}>{t.back}</button>
            <h2>{t[`n${categoryIndex + 1}`] ?? category.category}</h2>
            <div className="cgrid">
                {category.items.map((product, tier) => (
                    <ProductCard
                        key={product.name ?? product.sku}
                        product={product}
                        categoryIndex={categoryIndex}
                        lang={lang}
                        tier={tier}
                        translations={t}
                    />
                ))}
            </div>
        </div>
    );
}
