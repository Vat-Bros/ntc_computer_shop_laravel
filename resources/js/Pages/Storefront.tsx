import { useEffect, useState } from 'react';
import InsertForm from '../Components/Storefront/InsertForm';
import PcBuildPanel from '../Components/Storefront/PcBuildPanel';
import ProductCatalog from '../Components/Storefront/ProductCatalog';
import { AllProducts, CategoryProducts } from '../Components/Storefront/ProductViews';
import { ContactSection, WhyChooseUs } from '../Components/Storefront/StoreInformation';
import type { Language, StorefrontProps } from '../types/storefront';

type StorefrontView =
    | { kind: 'home' }
    | { kind: 'all' }
    | { kind: 'category'; categoryIndex: number }
    | { kind: 'insert' };

export default function Storefront(initialProps: StorefrontProps) {
    const [pageData, setPageData] = useState(initialProps);
    const { storefrontData, categories, assetBaseUrl, insertCategories } = pageData;
    const [lang, setLang] = useState<Language>('km');
    const [pcBuild, setPcBuild] = useState('office');
    const [view, setView] = useState<StorefrontView>({ kind: 'home' });
    const [scrollTarget, setScrollTarget] = useState<string | null>(null);

    useEffect(() => {
        try {
            const savedLanguage = localStorage.getItem('lang');
            if (savedLanguage === 'en' || savedLanguage === 'km') {
                setLang(savedLanguage);
            }
        } catch {
            // Ignore browser storage restrictions.
        }
    }, []);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    useEffect(() => {
        document.title = view.kind === 'insert'
            ? `${lang === 'km' ? 'បញ្ចូល' : 'Insert'} - NTC Computer`
            : `${storefrontData.T[lang].title} - NTC Computer`;
    }, [lang, storefrontData, view.kind]);

    useEffect(() => {
        if (!scrollTarget) return;

        document.getElementById(scrollTarget)?.scrollIntoView({ behavior: 'smooth' });
        setScrollTarget(null);
    }, [scrollTarget, view]);

    const translations = storefrontData.T[lang];
    const catalog = storefrontData.CATALOG ?? [];

    function toggleLanguage() {
        const nextLanguage = lang === 'km' ? 'en' : 'km';
        setLang(nextLanguage);
        try {
            localStorage.setItem('lang', nextLanguage);
        } catch {
            // Ignore browser storage restrictions.
        }
    }

    function showSection(sectionId: string) {
        setView({ kind: 'home' });
        setScrollTarget(sectionId);
    }

    function showAllProducts() {
        setView({ kind: 'all' });
        setScrollTarget('allview');
    }

    function showCategory(categoryIndex: number) {
        setView({ kind: 'category', categoryIndex });
        setScrollTarget('catview');
    }

    function showInsert() {
        setView({ kind: 'insert' });
        setScrollTarget('insertPageTop');
    }

    async function refreshStorefrontData() {
        const response = await fetch('/', {
            headers: { Accept: 'application/json' },
            credentials: 'same-origin',
        });

        if (!response.ok) {
            throw new Error(`Could not refresh the storefront (HTTP ${response.status}).`);
        }

        setPageData(await response.json() as StorefrontProps);
    }

    return (
        <>
            {view.kind !== 'insert' && (
                <header>
                    <div className="wrap">
                        <button className="logo" type="button" onClick={() => showSection('top')}>
                            NTC <b>COMPUTER</b>
                        </button>
                        <nav aria-label="Main navigation">
                            <button type="button" onClick={() => showSection('pc')}>{translations.nav_pc}</button>
                            <button type="button" onClick={() => showSection('acc')}>{translations.nav_accessories}</button>
                            <button type="button" onClick={showAllProducts}>{translations.nav_all}</button>
                            <button type="button" onClick={() => showSection('why')}>{translations.nav_why}</button>
                            <button type="button" onClick={() => showSection('visit')}>{translations.nav_visit}</button>
                            <button type="button" onClick={showInsert}>
                                {lang === 'km' ? 'បញ្ចូលផលិតផល' : 'Add product'}
                            </button>
                            <button className="lang" type="button" aria-label="Language" onClick={toggleLanguage}>
                                {translations.btn}
                            </button>
                        </nav>
                    </div>
                </header>
            )}

            {view.kind === 'home' && (
                <main id="top">
                    <div className="wrap hero">
                        <div>
                            <h1>{translations.h1}</h1>
                            <p className="lead">{translations.lead}</p>
                            <div className="row">
                                <button className="btn" type="button" onClick={() => showSection('pc')}>
                                    {translations.btn_see}
                                </button>
                                <button className="btn alt" type="button" onClick={() => showSection('visit')}>
                                    {translations.btn_visit}
                                </button>
                            </div>
                        </div>
                        <PcBuildPanel
                            buildKey={pcBuild}
                            builds={storefrontData.D}
                            translations={translations}
                            onBuildChange={setPcBuild}
                            assetBaseUrl={assetBaseUrl}
                        />
                    </div>

                    <ProductCatalog
                        categories={categories}
                        catalog={catalog}
                        translationsByLanguage={storefrontData.T}
                        translations={translations}
                        lang={lang}
                        onCategorySelect={showCategory}
                    />
                    <WhyChooseUs translations={translations} />
                    <ContactSection translations={translations} />
                </main>
            )}

            {view.kind === 'all' && (
                <AllProducts
                    catalog={catalog}
                    translations={translations}
                    lang={lang}
                    onBack={() => showSection('top')}
                    onCategorySelect={showCategory}
                />
            )}
            {view.kind === 'category' && (
                <CategoryProducts
                    catalog={catalog}
                    categoryIndex={view.categoryIndex}
                    translations={translations}
                    lang={lang}
                    onBack={() => showSection('acc')}
                />
            )}
            {view.kind === 'insert' && (
                <InsertForm
                    categories={insertCategories}
                    language={lang}
                    onCancel={() => showSection('top')}
                    onProductSaved={refreshStorefrontData}
                />
            )}

            {view.kind !== 'insert' && (
                <footer><div className="wrap"><span>{translations.foot}</span></div></footer>
            )}
        </>
    );
}
